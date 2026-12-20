import type { Service } from "./services";

/** Every service page has its own colour, running order and signature section. Colours live in signature.css. */
export type SectionName = "lead" | "signature" | "fit" | "way";
export type ServiceLook = {
  signature: "build" | "company" | "folio" | "landing" | "app" | "domain" | "release" | "month" | "repair" | "search" | "assistant" | "shop" | "redesign";
  title: string;
  /** Show the signature section on a full-width black band. */
  band?: boolean;
  order: SectionName[];
  fit: "cards" | "lines" | "bubbles";
  way: "card" | "steps" | "dark";
};

export const serviceLooks: Record<Service["slug"], ServiceLook> = {
  "website-development": { signature: "build", title: "From a plan to a live website", order: ["lead", "signature", "fit", "way"], fit: "cards", way: "card" },
  "corporate-websites": { signature: "company", title: "Same website. Four different visitors.", order: ["lead", "fit", "signature", "way"], fit: "lines", way: "steps" },
  "portfolio-websites": { signature: "folio", title: "What could yours look like?", band: true, order: ["signature", "lead", "way", "fit"], fit: "lines", way: "dark" },
  "landing-pages": { signature: "landing", title: "Every part has one job", order: ["lead", "signature", "way", "fit"], fit: "bubbles", way: "steps" },
  "ecommerce-websites": { signature: "shop", title: "Buy something. Then look behind the counter.", order: ["signature", "lead", "fit", "way"], fit: "cards", way: "dark" },
  "website-redesign": { signature: "redesign", title: "Drag the line", order: ["signature", "fit", "way", "lead"], fit: "lines", way: "card" },
  "custom-web-applications": { signature: "app", title: "Open a part of the system", order: ["fit", "lead", "signature", "way"], fit: "cards", way: "card" },
  "domain-management": { signature: "domain", title: "One name, connected to everything", order: ["signature", "fit", "lead", "way"], fit: "lines", way: "steps" },
  "hosting-deployment": { signature: "release", title: "Release it. Undo it. Sleep well.", band: true, order: ["lead", "signature", "way", "fit"], fit: "cards", way: "dark" },
  "website-maintenance": { signature: "month", title: "What a month of care looks like", order: ["lead", "signature", "fit", "way"], fit: "bubbles", way: "steps" },
  "technical-support": { signature: "repair", title: "Broken on the left. Fixed on the right.", order: ["fit", "signature", "lead", "way"], fit: "bubbles", way: "card" },
  "seo-optimization": { signature: "search", title: "The answer people stop at", order: ["lead", "signature", "fit", "way"], fit: "lines", way: "dark" },
  "ai-automation": { signature: "assistant", title: "It reads. You decide.", order: ["signature", "lead", "fit", "way"], fit: "bubbles", way: "steps" },
};
