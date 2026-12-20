/** Set NEXT_PUBLIC_SITE_URL to the live address, for example https://www.yourdomain.com */
const siteUrl = (process.env.NEXT_PUBLIC_SITE_URL || "https://example.com").replace(/\/$/, "");
export const isPlaceholderUrl = siteUrl === "https://example.com";

/**
 * Prices. This is the only place they are written: every card, table, question, message and search label reads them from here.
 * An empty value is not shown on the site. Fill in: yearlyRenewal, gst, delivery and startingPrices when they are decided.
 */
export const pricing = {
  types: [
    {
      id: "standard",
      name: "Standard",
      price: 12000,
      bestFor: "Small shops and new businesses",
      pages: 5,
      emails: 5,
      admin: false,
      searchConsole: false,
      payments: "",
      includes: ["Up to 5 pages", "Domain name and hosting, first year", "WhatsApp, call button and enquiry form", "Up to 5 business email addresses", "Basic SEO", "1 year of support for fixes"],
    },
    {
      id: "premium",
      name: "Premium",
      price: 22000,
      bestFor: "Growing businesses that need more pages",
      pages: 12,
      emails: 10,
      admin: true,
      searchConsole: true,
      payments: "One payment provider",
      includes: ["Up to 12 pages", "Everything in Standard", "Admin panel to change text and photos", "Online payments, one payment provider", "Up to 10 business email addresses", "Google Search Console setup"],
    },
    {
      id: "custom",
      name: "Custom",
      price: null,
      bestFor: "Online shops, booking, billing and special features",
      pages: null,
      emails: null,
      admin: true,
      searchConsole: true,
      payments: "Yes",
      includes: ["As many pages as you need", "Everything in Premium", "Online shop, with products and orders", "Booking and billing", "Special features for your work", "Email addresses as needed"],
    },
  ],
  /** Included in all three, the same way. */
  always: [
    "Domain name, first year",
    "Hosting, first year",
    "Works well on phones",
    "WhatsApp, call button and enquiry form",
    "Google Maps and social media links",
    "Secure https address (SSL)",
    "Basic SEO",
  ],
  support: "1 year",
  /** Cost of each year after the first, for example "₹0,000 a year". */
  yearlyRenewal: "",
  /** For example "Prices include GST." or "GST is extra." */
  gst: "",
  /** Normal time for a Standard website, for example "2 weeks". */
  delivery: "",
  /** Other services that have a starting price, in rupees. Services not listed say "Fixed price after a short call". */
  startingPrices: {} as Record<string, number>,
};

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
      { title: "Tell us about your business.", copy: "Call, send a WhatsApp message or fill in the form. A rough idea is enough." },
      { title: "Get one fixed price.", copy: "We write down the pages, what is included and what it costs. You say yes or no." },
      { title: "Send your text and photos.", copy: "Photos from your phone are fine to start with. We build, and you look at it on your own phone." },
      { title: "Go live.", copy: "We connect your domain and check everything. Then we help with fixes for 1 year." },
    ],
  },
  url: siteUrl,
  logo: {
    wordmark: "Technicians",
  },
  /** Empty values are not shown on the site. */
  contact: {
    email: "contact@hiretarget.in",
    phone: "+91 93906 16782",
    /** Country code and number, digits only. */
    whatsapp: "919390616782",
    address: "",
    /** For example "Monday to Saturday, 10 am to 7 pm". */
    hours: "",
    city: "Hyderabad",
    areas: ["Hyderabad", "Vijayawada", "Guntur"],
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
            { label: "Online Shops", href: "/services/ecommerce-websites" },
            { label: "Website Redesign", href: "/services/website-redesign" },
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
        {
          label: "Business types",
          links: [
            { label: "Function Halls", href: "/industries/function-halls" },
            { label: "Restaurants, Cafes, Bakeries", href: "/industries/restaurants-cafes-bakeries" },
            { label: "Boutiques and Salons", href: "/industries/boutiques-salons" },
          ],
        },
      ],
    },
    { label: "Pricing", href: "/pricing" },
    { label: "Our Work", href: "/work" },
    { label: "About", href: "/about" },
    { label: "Insights", href: "/insights" },
    { label: "Contact", href: "/contact" },
  ],
};
