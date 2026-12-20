import type { Cast } from "../casts";
import type { Build } from "../stage";

const services = () => import("./services");
const company = () => import("./company");
const reading = () => import("./reading");
const business = () => import("./business");

/** One scene per page, each a different idea. Service, project and article pages use their own slug as the key. */
export const pageScenes = {
  disciplines: () => company().then((s) => s.disciplines),
  services: () => services().then((s) => s.cube),
  "website-development": () => services().then((s) => s.browser),
  "corporate-websites": () => services().then((s) => s.city),
  "portfolio-websites": () => services().then((s) => s.gallery),
  "landing-pages": () => services().then((s) => s.click),
  "custom-web-applications": () => services().then((s) => s.layers),
  "domain-management": () => services().then((s) => s.globe),
  "hosting-deployment": () => services().then((s) => s.rocket),
  "website-maintenance": () => services().then((s) => s.gears),
  "technical-support": () => services().then((s) => s.repair),
  "seo-optimization": () => services().then((s) => s.lens),
  "ai-automation": () => services().then((s) => s.network),
  "ecommerce-websites": () => business().then((s) => s.bag),
  "website-redesign": () => business().then((s) => s.flip),
  pricing: () => business().then((s) => s.piles),
  "function-halls": () => business().then((s) => s.hall),
  "restaurants-cafes-bakeries": () => business().then((s) => s.dinner),
  "boutiques-salons": () => business().then((s) => s.rail),
  "how-much-does-a-website-cost-in-india": () => business().then((s) => s.iceberg),
  "do-i-need-a-website-with-instagram-and-google-maps": () => business().then((s) => s.three),
  "why-is-my-website-not-showing-on-google": () => business().then((s) => s.hidden),
  hiretarget: () => company().then((s) => s.people),
  hita: () => company().then((s) => s.coach),
  hirenzo: () => company().then((s) => s.voice),
  process: () => company().then((s) => s.stairs),
  technology: () => company().then((s) => s.orbit),
  contact: () => company().then((s) => s.mail),
  insights: () => reading().then((s) => s.book),
  "website-architecture-that-supports-growth": () => reading().then((s) => s.arch),
  "human-supervision-in-ai-workflows": () => reading().then((s) => s.approval),
  "what-technical-seo-actually-covers": () => reading().then((s) => s.crawler),
  privacy: () => reading().then((s) => s.padlock),
  cookies: () => reading().then((s) => s.cookie),
  terms: () => reading().then((s) => s.scales),
  sitemap: () => reading().then((s) => s.map),
  missing: () => reading().then((s) => s.missing),
} satisfies Record<string, () => Promise<Build>>;

/** Groups of loose parts with physics; see parts-scene.ts. */
export const groupScenes = {
  home: () => import("../casts").then((s) => s.ballCast),
  about: () => import("../casts").then((s) => s.productCast),
  work: () => import("../casts").then((s) => s.logoCast),
} satisfies Record<string, () => Promise<Cast>>;

export const isGroup = (scene: PageScene): scene is keyof typeof groupScenes => scene in groupScenes;

export type PageScene = keyof typeof pageScenes | keyof typeof groupScenes;
