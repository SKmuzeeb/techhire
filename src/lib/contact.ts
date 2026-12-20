import { pricing, siteConfig } from "@/config/site";

export type WebsiteType = (typeof pricing.types)[number];

export const rupees = (amount: number) => `₹${amount.toLocaleString("en-IN")}`;

export const standard = pricing.types[0];
export const premiumPrice = rupees(pricing.types[1].price as number);
export const lowestPrice = rupees(standard.price as number);
export const startsFrom = `Website building starts from ${lowestPrice}`;

/** What a page may say about money: its own starting price, the website price, or that a call comes first. */
export function priceLine(slug: string) {
  const own = pricing.startingPrices[slug];
  if (own) return `Starts from ${rupees(own)}`;
  return websiteBuilding.has(slug) ? startsFrom : "Fixed price after a short call";
}
/** Pages about an ordinary business website, which the Standard price covers. */
const websiteBuilding = new Set(["website-development", "corporate-websites", "portfolio-websites", "function-halls", "restaurants-cafes-bakeries", "boutiques-salons"]);

/** Said beside the prices until the exact values are set in site.ts. */
export const yearlyLine = pricing.yearlyRenewal
  ? `After the first year, domain and hosting renew at ${pricing.yearlyRenewal}.`
  : "Domain and hosting are included for the first year. After that they renew every year, and the renewal amount is written in your price before you agree.";
export const gstLine = pricing.gst || "Your written price also says if GST applies.";

export const phoneLink = `tel:${siteConfig.contact.phone.replace(/\s/g, "")}`;
export const whatsappLink = (message: string) => `https://wa.me/${siteConfig.contact.whatsapp}?text=${encodeURIComponent(message)}`;

const greeting = `Hi ${siteConfig.name},`;
export const generalMessage = `${greeting} I need a website for my business.`;
export const typeMessage = (type: WebsiteType) =>
  type.price
    ? `${greeting} I am interested in the ${type.name} website at ${rupees(type.price)}.`
    : `${greeting} I need a custom website. Can we discuss it?`;

/** "Hyderabad, Vijayawada and Guntur" */
export const areaList = new Intl.ListFormat("en-GB", { type: "conjunction" }).format(siteConfig.contact.areas);
