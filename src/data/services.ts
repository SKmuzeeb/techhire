import { lowestPrice } from "@/lib/contact";

export type Service = {
  slug:
    | "website-development"
    | "corporate-websites"
    | "portfolio-websites"
    | "landing-pages"
    | "ecommerce-websites"
    | "website-redesign"
    | "custom-web-applications"
    | "domain-management"
    | "hosting-deployment"
    | "website-maintenance"
    | "technical-support"
    | "seo-optimization"
    | "ai-automation";
  title: string;
  shortTitle: string;
  /** One short line for menus and lists. */
  summary: string;
  description: string;
  hero: string;
  /** Search result title and description. One search intent per page. */
  seoTitle: string;
  seoDescription: string;
  category: "Build" | "Operate" | "Grow";
};

export const services: Service[] = [
  {
    slug: "website-development",
    seoTitle: "Need a Website for Your Business? We Build It",
    seoDescription: `Business websites from ${lowestPrice}, with domain and hosting for the first year. See the steps, what is included and an example being built.`,
    title: "Website Development",
    shortTitle: "Websites",
    summary: "Responsive sites built to be found and understood.",
    description: "Responsive, performance-focused websites that turn clear business ideas into credible digital experiences.",
    hero: "Websites That Make Your Business Impossible to Ignore.",
    category: "Build",
  },
  {
    slug: "corporate-websites",
    seoTitle: "Corporate Website Design Services",
    seoDescription: "Corporate websites that explain what your company does, who leads it and how to start a conversation. Clear structure, fast pages and easy content updates.",
    title: "Corporate Website Development",
    shortTitle: "Corporate",
    summary: "Company sites with a clear structure and voice.",
    description: "Structured company websites that communicate capability, credibility and commercial value.",
    hero: "A Digital Presence That Reflects Your Ambition.",
    category: "Build",
  },
  {
    slug: "portfolio-websites",
    seoTitle: "Portfolio Website Cost in India and Examples",
    seoDescription: `Portfolio websites for photographers, architects, designers and studios, from ${lowestPrice}. See four example layouts and what decides the cost.`,
    title: "Portfolio Websites",
    shortTitle: "Portfolios",
    summary: "Your best work, on one link.",
    description: "Portfolio websites for people and studios whose past work is the best reason to hire them.",
    hero: "Your Best Work Deserves Its Own Place.",
    category: "Build",
  },
  {
    slug: "landing-pages",
    seoTitle: "Landing Page Cost in India and What You Get",
    seoDescription: "One page for one advert, one offer and one action. What decides the cost of a landing page, what is included and how each part earns its place.",
    title: "Landing Page Development",
    shortTitle: "Landing Pages",
    summary: "One audience, one offer, one next step.",
    description: "Conversion-focused pages built around a specific audience, offer and next step.",
    hero: "Every Click Should Have a Purpose.",
    category: "Build",
  },
  {
    slug: "ecommerce-websites",
    seoTitle: "Ecommerce Website Development in Hyderabad",
    seoDescription: "Online shops with products, cart, UPI and card payments, stock and delivery. Try our example shop, then get one fixed price after a short call.",
    title: "Online Shop and Ecommerce Websites",
    shortTitle: "Online Shops",
    summary: "Products, cart, payments and orders.",
    description: "An online shop where people choose, pay and get a message when the parcel leaves. You see the order and the stock.",
    hero: "Open a Shop That Never Closes.",
    category: "Build",
  },
  {
    slug: "website-redesign",
    seoTitle: "Website Redesign Cost in India and How It Works",
    seoDescription: "What decides the cost of a website redesign, what happens to your old pages and links, and how to change the look without losing visitors.",
    title: "Website Redesign",
    shortTitle: "Redesign",
    summary: "A new look, with your old links working.",
    description: "We keep what brings you customers, replace what does not, and move your old addresses safely.",
    hero: "Same Business. A Website That Finally Shows It.",
    category: "Build",
  },
  {
    slug: "custom-web-applications",
    seoTitle: "Custom Software Development Company in Hyderabad",
    seoDescription: "Billing, stock, booking, customer portals and admin panels, made around how your business already works. Built in stages, with a fixed price for each.",
    title: "Custom Web Applications",
    shortTitle: "Web Apps",
    summary: "Dashboards, portals and workflow systems.",
    description: "Secure, maintainable software designed around the way your team and customers actually work.",
    hero: "Software Built Around the Way Your Business Works.",
    category: "Build",
  },
  {
    slug: "domain-management",
    seoTitle: "Business Email Setup and Domain Management",
    seoDescription: "Email at your own business name, domain registration, DNS records and SSL. Everything in your name, with a written note of what is connected where.",
    title: "Domain and DNS Management",
    shortTitle: "Domains",
    summary: "Registration, records, SSL and migration.",
    description: "Practical domain ownership, DNS configuration and migration support.",
    hero: "Your Domain. Your Digital Identity. Properly Connected.",
    category: "Operate",
  },
  {
    slug: "hosting-deployment",
    seoTitle: "Domain and Hosting Price in India, Explained",
    seoDescription: "What domain and hosting really cost each year, why the second year is often higher, and what is included in our website prices.",
    title: "Hosting and Deployment",
    shortTitle: "Deployment",
    summary: "Environments, releases and the move to live.",
    description: "Reliable deployment from development environments through to a live, connected website.",
    hero: "From Development to a Live, Reliable Website.",
    category: "Operate",
  },
  {
    slug: "website-maintenance",
    seoTitle: "Website Maintenance Cost in India and What It Covers",
    seoDescription: "What website care includes, what decides its cost and when you need it: updates, backups, security fixes, checks and content changes.",
    title: "Website Maintenance",
    shortTitle: "Maintenance",
    summary: "Updates, backups, monitoring and fixes.",
    description: "Ongoing updates, security care, performance monitoring and technical support.",
    hero: "Your Website Doesn't Stop at Launch. Neither Should We.",
    category: "Operate",
  },
  {
    slug: "technical-support",
    seoTitle: "Fix My Website: Repair and Technical Support",
    seoDescription: "Website down, slow, hacked or not sending emails? We find the cause, repair websites and web applications, and explain what happened in plain words.",
    title: "Website Repair and Tech Support",
    shortTitle: "Repair & Support",
    summary: "Broken, slow or hacked. We fix it.",
    description: "We repair websites and web applications, including ones we did not build, and explain what went wrong.",
    hero: "Something Broke. We Fix It.",
    category: "Operate",
  },
  {
    slug: "seo-optimization",
    seoTitle: "SEO Company in Hyderabad for Small Businesses",
    seoDescription: "Technical and on-page SEO, Google Business Profile and Search Console for businesses in Hyderabad. Honest reports, and no promises about positions.",
    title: "Google SEO and Optimization",
    shortTitle: "SEO",
    summary: "Technical and on-page work for search.",
    description: "Technical and on-page improvements that help search engines understand and access your website.",
    hero: "Make Your Website Easier to Discover.",
    category: "Grow",
  },
  {
    slug: "ai-automation",
    seoTitle: "AI Chatbot for Your Website and Daily Work",
    seoDescription: "A chatbot that answers from your own content, reads invoices and prepares replies, while a person approves what matters. Try the example.",
    title: "AI Integration and Automation",
    shortTitle: "AI & Automation",
    summary: "Supervised AI inside the tools you use.",
    description: "Human-supervised AI and workflow automation grounded in practical business needs.",
    hero: "Bring Intelligent Automation Into Your Business.",
    category: "Grow",
  },
];

