/**
 * Prepares the folder that Catalyst AppSail runs: the standalone Next.js server, its static files
 * and app-config.json. Run "npm run pack" after "npm run build", then "catalyst deploy appsail".
 *
 * Mail settings are read from .env.deploy, which is never committed. They are added to app-config.json
 * inside .appsail, which is never committed either.
 */
import { cpSync, existsSync, readFileSync, readdirSync, rmSync, writeFileSync } from "node:fs";
import { join } from "node:path";
import { parseEnv } from "node:util";

const out = ".appsail";
const standalone = join(".next", "standalone");
if (!existsSync(join(standalone, "server.js"))) throw new Error('Run "npm run build" first.');

rmSync(out, { recursive: true, force: true });
cpSync(standalone, out, { recursive: true, dereference: true });
for (const name of readdirSync(out)) if (name.startsWith(".env")) rmSync(join(out, name));
cpSync("public", join(out, "public"), { recursive: true });
cpSync(join(".next", "static"), join(out, ".next", "static"), { recursive: true });

// AppSail tells the app which port to use through its own variable.
writeFileSync(
  join(out, "start.js"),
  'process.env.PORT = process.env.X_ZOHO_CATALYST_LISTEN_PORT || process.env.PORT || "9000";\nprocess.env.HOSTNAME = "0.0.0.0";\nrequire("./server.js");\n',
);

const allowed = ["SMTP_HOST", "SMTP_PORT", "SMTP_USER", "SMTP_PASS", "ENQUIRY_TO"];
const values = existsSync(".env.deploy") ? parseEnv(readFileSync(".env.deploy", "utf8")) : {};
const env = Object.fromEntries(allowed.filter((key) => values[key]).map((key) => [key, values[key]]));
// Without a local password, leave out the mail settings so a deployment does not replace the ones saved in Catalyst.
const mail = env.SMTP_PASS ? { env_variables: env } : {};
writeFileSync(
  join(out, "app-config.json"),
  JSON.stringify({ command: "node start.js", build_path: "./", stack: "node20", ...mail, memory: 512, scripts: {} }, null, 2),
);
console.log(`Packed ${out}. Mail is ${env.SMTP_PASS ? "configured" : "left as it is in Catalyst: no SMTP_PASS in .env.deploy"}.`);
