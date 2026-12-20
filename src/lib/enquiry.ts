import nodemailer from "nodemailer";

/** Fields the website may send, in the order they appear in the email. */
const fields = {
  name: ["Name", 120],
  email: ["Email", 200],
  phone: ["Phone", 40],
  company: ["Company", 160],
  subject: ["Subject", 160],
  services: ["Interested in", 600],
  budget: ["Price type", 60],
  timeline: ["Timeline", 60],
  message: ["Message", 6000],
} as const;

type Field = keyof typeof fields;
export type Enquiry = Partial<Record<Field, string>>;

const emailPattern = /^[^\s@<>,;:"]+@[^\s@<>,;:"]+\.[^\s@<>,;:"]{2,}$/;

/** Returns clean values, or the message to show the visitor. */
export function readEnquiry(input: Record<string, unknown>): { enquiry: Enquiry } | { problem: string } {
  const enquiry: Enquiry = {};
  for (const key of Object.keys(fields) as Field[]) {
    const raw = input[key];
    const value = (Array.isArray(raw) ? raw.filter((item) => typeof item === "string").join(", ") : typeof raw === "string" ? raw : "").trim();
    if (value.length > fields[key][1]) return { problem: `${fields[key][0]} is too long.` };
    // Only the message may contain line breaks, so nothing can add extra mail headers.
    if (value) enquiry[key] = key === "message" ? value : value.replace(/[\r\n]+/g, " ");
  }
  if (!enquiry.name) return { problem: "Please enter your name." };
  if (!enquiry.email || !emailPattern.test(enquiry.email)) return { problem: "Please enter a valid email address." };
  if (!enquiry.message && !enquiry.services) return { problem: "Please tell us what you need." };
  return { enquiry };
}

/** Sends the enquiry to the company inbox. Throws when mail is not configured or the server refuses it. */
export async function sendEnquiry(enquiry: Enquiry) {
  const { SMTP_HOST, SMTP_PORT = "465", SMTP_USER, SMTP_PASS, ENQUIRY_TO } = process.env;
  if (!SMTP_HOST || !SMTP_USER || !SMTP_PASS) throw new Error("Mail is not configured: set SMTP_HOST, SMTP_USER and SMTP_PASS.");
  const port = Number(SMTP_PORT);
  const transport = nodemailer.createTransport({
    host: SMTP_HOST,
    port,
    secure: port === 465,
    requireTLS: port !== 465 && process.env.SMTP_ALLOW_PLAIN !== "true",
    auth: { user: SMTP_USER, pass: SMTP_PASS },
    connectionTimeout: 10_000,
    greetingTimeout: 10_000,
    socketTimeout: 20_000,
  });
  const lines = (Object.keys(fields) as Field[]).flatMap((key) => {
    const value = enquiry[key];
    if (!value) return [];
    return key === "message" ? ["", `${fields[key][0]}:`, value] : [`${fields[key][0]}: ${value}`];
  });
  await transport.sendMail({
    from: { name: "Technicians website", address: SMTP_USER },
    to: ENQUIRY_TO || SMTP_USER,
    replyTo: { name: enquiry.name ?? "", address: enquiry.email ?? "" },
    subject: `New enquiry from ${enquiry.name}: ${enquiry.services || enquiry.subject || "website contact"}`.slice(0, 180),
    text: [...lines, "", "Reply to this email to answer the visitor."].join("\n"),
  });
}
