import type { LayerId } from "@/components/home/stack";
import { pricing } from "@/config/site";
import { lowestPrice, premiumPrice, yearlyLine } from "@/lib/contact";

/** Homepage copy. Short sentences, one idea each. */

export const trustPoints = [
  "Domain and hosting for the first year",
  "Works well on phones",
  "WhatsApp and call buttons",
  "Support for fixes for 1 year",
];

export const buildServices = [
  { title: "Business Website", href: "/services/website-development", copy: "Be found, be understood, get the call." },
  { title: "Online Shop", href: "/services/ecommerce-websites", copy: "Products, payments and orders in one place." },
  { title: "Website Redesign", href: "/services/website-redesign", copy: "A new look for an old website." },
  { title: "Landing Page", href: "/services/landing-pages", copy: "One page for one offer." },
  { title: "Custom Web Application", href: "/services/custom-web-applications", copy: "When a spreadsheet is no longer enough." },
];

export const moreServices = [
  ["Company websites", "/services/corporate-websites"],
  ["Portfolio websites", "/services/portfolio-websites"],
  ["Website repair", "/services/technical-support"],
  ["Website care", "/services/website-maintenance"],
  ["Domain names", "/services/domain-management"],
  ["Hosting", "/services/hosting-deployment"],
  ["Google SEO", "/services/seo-optimization"],
  ["AI automation", "/services/ai-automation"],
] as const;

export const flight: Array<{ layer: LayerId; title: string; copy: string }> = [
  { layer: "interface", title: "Start with what people see.", copy: "Pages that look right on every phone." },
  { layer: "services", title: "Connect every part.", copy: "WhatsApp, forms, maps and payments." },
  { layer: "verify", title: "Test before it goes live.", copy: "Every change is checked by a person." },
  { layer: "data", title: "Keep every record safe.", copy: "Enquiries, orders and bookings in order." },
  { layer: "infra", title: "Put it online in your name.", copy: "Domain, hosting and a secure address." },
  { layer: "infra", title: "Then go live.", copy: "And we stay close after launch." },
];

export const questions = [
  ["How much does a website cost?", `A website with up to ${pricing.types[0].pages} pages is ${lowestPrice}. Up to ${pricing.types[1].pages} pages with an admin panel and online payments is ${premiumPrice}. Online shops, booking and billing get a fixed price after a short call.`],
  ["How long will my project take?", "It depends on the number of pages and how soon we have your text and photos. You get a schedule with your price, and we tell you early if anything moves it."],
  ["Who will build my website?", "A small team: an architect, two developers and a tester. You talk to the people who do the work."],
  ["Who owns the finished work?", "You do. Code, domain and hosting accounts are in your name unless we agree something else in writing."],
  ["What is included in the price?", `Domain name and hosting for the first year, WhatsApp and call buttons, an enquiry form, business email, basic SEO and support for fixes for ${pricing.support}. ${yearlyLine}`],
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
