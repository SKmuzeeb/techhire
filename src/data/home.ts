import type { LayerId } from "@/components/home/stack";

/** Homepage copy. Short sentences, one idea each. */

export const trustPoints = [
  "Experienced Engineering Team",
  "AI-Assisted Development",
  "Quality-Driven Delivery",
  "End-to-End Technical Support",
];

export const roleNotes: Record<string, string> = {
  "Solution Architect": "Decides how the parts fit together, before anyone builds them.",
  "Senior Developer": "Writes the difficult parts and reviews the rest.",
  "Full-Stack Developer": "Connects screens, services and data into one product.",
  "QA Engineer": "Tries to break it before your customers do.",
};

export const buildServices = [
  { title: "Website Development", href: "/services/website-development", copy: "For businesses that need to be found and understood." },
  { title: "Corporate Websites", href: "/services/corporate-websites", copy: "For companies with services, leadership and partners to present." },
  { title: "Landing Pages", href: "/services/landing-pages", copy: "For one campaign, one audience and one action." },
  { title: "Custom Web Applications", href: "/services/custom-web-applications", copy: "For work that spreadsheets can no longer hold." },
];

export const runServices = [
  { title: "Domain and DNS", href: "/services/domain-management", copy: "Your name, pointed at the right place. You keep ownership.", steps: ["A", "yourcompany.com", "203.0.113.10"] },
  { title: "Hosting and Deployment", href: "/services/hosting-deployment", copy: "From our machines to your customers, in repeatable steps.", steps: ["build", "test", "release", "verify"] },
  { title: "Website Maintenance", href: "/services/website-maintenance", copy: "Someone looks after it, so you do not have to remember.", steps: ["backup", "patch", "monitor"] },
];

export const reasons = [
  ["Architecture first", "We plan the system before we write it, so less gets rebuilt later."],
  ["Senior hands on the work", "Experienced engineers build your product. They do not only review it."],
  ["Plain communication", "You hear what is done, what is next and what is stuck."],
  ["Tested as it grows", "Quality checks run with every stage, not in the last week."],
  ["Easy to take over", "Clear structure and notes, so another engineer can pick it up."],
  ["One clear owner", "Every technical decision has a name beside it."],
  ["AI with supervision", "AI speeds up the routine. A person checks what ships."],
  ["One team, start to finish", "Design, build, hosting and support, without handing you around."],
];

export const supervision = [
  ["Understand", "Summarises notes and finds gaps in a brief", "What the product must do"],
  ["Architect", "Compares options and drafts diagrams", "Which structure to commit to"],
  ["Engineer", "Drafts routine code and repetitive changes", "What is correct and what is kept"],
  ["Validate", "Suggests test cases and unusual inputs", "Whether it is ready to release"],
  ["Deploy", "Prepares release notes and checklists", "When it goes live"],
  ["Improve", "Groups feedback and spots patterns", "What is worth changing next"],
];

export const flight: Array<{ layer: LayerId; title: string; copy: string }> = [
  { layer: "interface", title: "Start with what people touch.", copy: "Screens built with Next.js, React and TypeScript." },
  { layer: "services", title: "Connect every moving part.", copy: "Logins, rules and integrations, in Node.js." },
  { layer: "verify", title: "Test before it passes.", copy: "Each change is checked. Failures are turned back." },
  { layer: "data", title: "Keep every record straight.", copy: "Modelled around your business, in PostgreSQL." },
  { layer: "infra", title: "Run it where you own it.", copy: "Cloud hosting, DNS and SSL, in your account." },
  { layer: "infra", title: "Then go live.", copy: "And we stay close after launch." },
];

const everyDay = Array.from({ length: 28 }, (_, day) => day + 1);

export const care = [
  { name: "Updates", copy: "Frameworks and packages kept current", days: [3, 10, 17, 24] },
  { name: "Security", copy: "Known issues reviewed and patched", days: [5, 19] },
  { name: "Backups", copy: "Copies taken, and restores tested", days: everyDay },
  { name: "Monitoring", copy: "Uptime and errors watched", days: everyDay },
  { name: "Content", copy: "Text, images and pages changed for you", days: [8, 15, 22] },
  { name: "Performance", copy: "Speed measured and tuned", days: [26] },
  { name: "Support", copy: "Questions answered by an engineer", days: [4, 12, 13, 21] },
];

export const questions = [
  ["Will I know the price before you start?", "Yes. We agree the scope and one fixed price in writing first. If something changes later, you see the new cost before we do the work."],
  ["How long will my project take?", "It depends on the scope, so we will not guess here. You get a schedule with your price, and we tell you early if anything moves it."],
  ["Do you work with clients in other countries?", "Yes. We work online, so calls, reviews and releases happen the same way wherever you are. We agree meeting times that suit your time zone."],
  ["Who owns the finished work?", "You do. Code, domain and hosting accounts are in your name unless we agree something else in writing."],
  ["What is not included in the price?", "Third-party costs such as domains, hosting and paid licences. We list them separately, so you always know what goes where."],
  ["Does AI write my software?", "It helps with drafts and routine work. Engineers direct it, review it and stay responsible for what ships."],
];

/** Words and colours on the balls in the opening. Each tap shows the next set. Eight of each, largest ball first. */
export const ballSets = [
  {
    name: "What we do",
    words: ["Engineering", "Development", "Website Design", "Architecture", "Testing", "Support", "SEO", "Hosting"],
    colors: ["#0a0a0a", "#62bff2", "#f4f4f4", "#9c9c9c", "#f4f4f4", "#0a0a0a", "#62bff2", "#0a0a0a"],
  },
  {
    name: "What we build",
    words: ["Corporate Websites", "Landing Pages", "Web Apps", "Customer Portals", "Online Forms", "Admin Panels", "APIs", "AI Tools"],
    colors: ["#6f69ea", "#f37046", "#f4f4f4", "#0a0a0a", "#b5a3e6", "#f37046", "#6f69ea", "#f4f4f4"],
  },
  {
    name: "How we work",
    words: ["Discover", "Architect", "Design", "Develop", "Test", "Deploy", "Support", "Improve"],
    colors: ["#f6c445", "#0a0a0a", "#2fa97c", "#f4f4f4", "#f6c445", "#2fa97c", "#0a0a0a", "#f4f4f4"],
  },
];
