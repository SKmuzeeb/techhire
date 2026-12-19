/** Set NEXT_PUBLIC_SITE_URL to the live address, for example https://www.yourdomain.com */
const siteUrl = (process.env.NEXT_PUBLIC_SITE_URL || "https://example.com").replace(/\/$/, "");
export const isPlaceholderUrl = siteUrl === "https://example.com";

export const siteConfig = {
  name: "Technicians",
  legalName: "Technicians Software & IT Solutions",
  description:
    "AI-Driven Engineering. Human Expertise. Faster Digital Delivery.",
  promise: "We transform business requirements into thoughtfully engineered digital solutions.",
  /**
   * What Technicians commits to, in public. Each line is a business commitment:
   * reword or remove any that the team will not honour on every project.
   */
  commitments: {
    heroNote: "One fixed price, in writing, before any work starts.",
    steps: [
      { title: "Tell us what you need.", copy: "A few questions, online. A rough idea is enough." },
      { title: "Get one fixed price.", copy: "We write down what is included and what it costs." },
      { title: "Watch it take shape.", copy: "We build in stages, and you try each one before the next." },
    ],
    promises: [
      { title: "One price, in writing.", copy: "You approve the scope and cost before we start. Any change is priced before it is made." },
      { title: "It belongs to you.", copy: "Your code, domain and hosting account, in your name unless we agree otherwise in writing." },
      { title: "You talk to engineers.", copy: "The people who answer your questions are the people building the product." },
      { title: "We stay after launch.", copy: "Choose a care plan, or take the handover notes and run it yourself." },
    ],
  },
  url: siteUrl,
  logo: {
    wordmark: "Technicians",
  },
  /** Empty values are not shown on the site. */
  contact: {
    email: "contact@hiretarget.in",
    phone: "",
    whatsapp: "",
    address: "",
  },
  team: [
    { name: "Muzeeb", initials: "MZ", role: "CEO & Founder", expertise: "Business leadership and full-stack engineering", accent: "#0a0a0a" },
    { name: "Mohammad", initials: "MO", role: "Solution Architect", expertise: "Systems architecture and technical strategy", accent: "#8c8c8c" },
    { name: "Arshan", initials: "AR", role: "Senior Developer", expertise: "Complex applications and engineering leadership", accent: "#5d5d5d" },
    { name: "Jani", initials: "JA", role: "Full-Stack Developer", expertise: "Frontend, backend and database engineering", accent: "#868686" },
    { name: "Sudha", initials: "SU", role: "QA Engineer", expertise: "Testing, validation and software quality", accent: "#717171" },
  ],
  /** Leave a URL empty until the profile exists. Empty entries are not shown on the site. */
  social: {
    linkedin: "",
    instagram: "",
    github: "",
  },
  navigation: [
    { label: "Home", href: "/" },
    {
      label: "Services",
      href: "/services",
      children: [
        {
          label: "Build",
          links: [
            { label: "Website Development", href: "/services/website-development" },
            { label: "Corporate Websites", href: "/services/corporate-websites" },
            { label: "Portfolio Websites", href: "/services/portfolio-websites" },
            { label: "Landing Pages", href: "/services/landing-pages" },
            { label: "Custom Web Applications", href: "/services/custom-web-applications" },
          ],
        },
        {
          label: "Operate",
          links: [
            { label: "Domain and DNS Management", href: "/services/domain-management" },
            { label: "Hosting and Deployment", href: "/services/hosting-deployment" },
            { label: "Website Maintenance", href: "/services/website-maintenance" },
            { label: "Repair and Tech Support", href: "/services/technical-support" },
          ],
        },
        {
          label: "Grow",
          links: [
            { label: "Google SEO and Optimization", href: "/services/seo-optimization" },
            { label: "AI Integration and Automation", href: "/services/ai-automation" },
          ],
        },
      ],
    },
    { label: "Our Work", href: "/work" },
    { label: "About", href: "/about" },
    { label: "Insights", href: "/insights" },
    { label: "Contact", href: "/contact" },
  ],
};
