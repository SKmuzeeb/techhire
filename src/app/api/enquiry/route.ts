import { readEnquiry, sendEnquiry } from "@/lib/enquiry";

const windowMs = 10 * 60 * 1000;
const limit = 5;
const recent = new Map<string, number[]>();

/** A small brake on repeated sending. It lives in memory, so it restarts with the server. */
function tooMany(visitor: string) {
  const now = Date.now();
  if (recent.size > 5000) recent.clear();
  const times = (recent.get(visitor) ?? []).filter((time) => now - time < windowMs);
  times.push(now);
  recent.set(visitor, times);
  return times.length > limit;
}

export async function POST(request: Request) {
  const answer = (status: number, error?: string) => Response.json(error ? { ok: false, error } : { ok: true }, { status });
  if (Number(request.headers.get("content-length") ?? 0) > 20_000) return answer(413, "Your message is too long.");

  let body: unknown;
  try {
    body = JSON.parse((await request.text()).slice(0, 20_001));
  } catch {
    return answer(400, "We could not read the form. Please try again.");
  }
  if (!body || typeof body !== "object") return answer(400, "We could not read the form. Please try again.");
  const input = body as Record<string, unknown>;
  // A hidden field that people never fill in. Robots do.
  if (input.website) return answer(200);

  const result = readEnquiry(input);
  if ("problem" in result) return answer(400, result.problem);
  const visitor = request.headers.get("x-forwarded-for")?.split(",")[0].trim() || "unknown";
  if (tooMany(visitor)) return answer(429, "You have sent several messages. Please wait a few minutes.");

  try {
    await sendEnquiry(result.enquiry);
    return answer(200);
  } catch (error) {
    console.error("Enquiry email failed:", error instanceof Error ? error.message : "unknown error");
    return answer(502, "Your message was not sent. Please email us directly.");
  }
}
