export type Service = {
  slug:
    | "website-development"
    | "corporate-websites"
    | "portfolio-websites"
    | "landing-pages"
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
    seoTitle: "Website Development Company for Growing Businesses",
    seoDescription: "Responsive, fast and SEO-ready business websites, designed and built by engineers. One fixed price in writing before any work starts.",
    title: "Website Development",
    shortTitle: "Websites",
    summary: "Responsive sites built to be found and understood.",
    description: "Responsive, performance-focused websites that turn clear business ideas into credible digital experiences.",
    hero: "Websites That Make Your Business Impossible to Ignore.",
    category: "Build",
  },
  {
    slug: "corporate-websites",
    seoTitle: "Corporate Website Design and Development Services",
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
    seoTitle: "Portfolio Website Design and Development",
    seoDescription: "Portfolio websites for designers, photographers, studios and professionals. Your best work first, fast images, your own domain and easy updates.",
    title: "Portfolio Websites",
    shortTitle: "Portfolios",
    summary: "Your best work, on one link.",
    description: "Portfolio websites for people and studios whose past work is the best reason to hire them.",
    hero: "Your Best Work Deserves Its Own Place.",
    category: "Build",
  },
  {
    slug: "landing-pages",
    seoTitle: "Landing Page Design and Development Services",
    seoDescription: "Landing pages built for one audience, one offer and one action. Copy structure, lead forms, analytics and testing handled by one engineering team.",
    title: "Landing Page Development",
    shortTitle: "Landing Pages",
    summary: "One audience, one offer, one next step.",
    description: "Conversion-focused pages built around a specific audience, offer and next step.",
    hero: "Every Click Should Have a Purpose.",
    category: "Build",
  },
  {
    slug: "custom-web-applications",
    seoTitle: "Custom Web Application Development Company",
    seoDescription: "Custom dashboards, CRM systems, admin and customer portals and workflow software, designed around how your business already works.",
    title: "Custom Web Applications",
    shortTitle: "Web Apps",
    summary: "Dashboards, portals and workflow systems.",
    description: "Secure, maintainable software designed around the way your team and customers actually work.",
    hero: "Software Built Around the Way Your Business Works.",
    category: "Build",
  },
  {
    slug: "domain-management",
    seoTitle: "Domain and DNS Management Services",
    seoDescription: "Help with domain registration, DNS records, subdomains, SSL and domain migration. You keep ownership of your domain and full control of the account.",
    title: "Domain and DNS Management",
    shortTitle: "Domains",
    summary: "Registration, records, SSL and migration.",
    description: "Practical domain ownership, DNS configuration and migration support.",
    hero: "Your Domain. Your Digital Identity. Properly Connected.",
    category: "Operate",
  },
  {
    slug: "hosting-deployment",
    seoTitle: "Website Hosting Setup and Deployment Services",
    seoDescription: "Hosting advice, environment setup, frontend and backend deployment, SSL and migration, configured in an account that stays in your name.",
    title: "Hosting and Deployment",
    shortTitle: "Deployment",
    summary: "Environments, releases and the move to live.",
    description: "Reliable deployment from development environments through to a live, connected website.",
    hero: "From Development to a Live, Reliable Website.",
    category: "Operate",
  },
  {
    slug: "website-maintenance",
    seoTitle: "Website Maintenance Services and Support Plans",
    seoDescription: "Website updates, backups, security patches, uptime monitoring, bug fixes and content changes, under a plan with clear limits and response expectations.",
    title: "Website Maintenance",
    shortTitle: "Maintenance",
    summary: "Updates, backups, monitoring and fixes.",
    description: "Ongoing updates, security care, performance monitoring and technical support.",
    hero: "Your Website Doesn't Stop at Launch. Neither Should We.",
    category: "Operate",
  },
  {
    slug: "technical-support",
    seoTitle: "Website Repair and Technical Support Services",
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
    seoTitle: "Technical SEO and Google Optimization Services",
    seoDescription: "Technical and on-page SEO, Search Console, Analytics 4, sitemaps, page speed and indexing. Honest reporting, and no promises about rankings.",
    title: "Google SEO and Optimization",
    shortTitle: "SEO",
    summary: "Technical and on-page work for search.",
    description: "Technical and on-page improvements that help search engines understand and access your website.",
    hero: "Make Your Website Easier to Discover.",
    category: "Grow",
  },
  {
    slug: "ai-automation",
    seoTitle: "AI Integration and Workflow Automation Services",
    seoDescription: "Add AI to customer support, documents and internal workflows, with human approval, validation and an audit trail designed in from the start.",
    title: "AI Integration and Automation",
    shortTitle: "AI & Automation",
    summary: "Supervised AI inside the tools you use.",
    description: "Human-supervised AI and workflow automation grounded in practical business needs.",
    hero: "Bring Intelligent Automation Into Your Business.",
    category: "Grow",
  },
];

