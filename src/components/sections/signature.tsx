import type { ComponentType } from "react";
import type { ServiceLook } from "@/data/service-looks";
import { AppShow, BuildShow, LandingShow, MonthShow, PortfolioShow, ReleaseShow, RepairShow, type ShowcaseItems } from "@/components/sections/showcases";
import { AssistantShow, CompanyShow, DomainShow, SearchShow } from "@/components/sections/showcases-more";
import { RedesignShow, ShopShow } from "@/components/sections/showcases-business";
import "@/styles/signature.css";
import "@/styles/showcases.css";
import "@/styles/showcases-more.css";
import "@/styles/showcases-business.css";

const shows: Record<ServiceLook["signature"], ComponentType<{ items: ShowcaseItems }>> = {
  build: BuildShow,
  company: CompanyShow,
  folio: PortfolioShow,
  landing: LandingShow,
  app: AppShow,
  domain: DomainShow,
  release: ReleaseShow,
  month: MonthShow,
  repair: RepairShow,
  search: SearchShow,
  assistant: AssistantShow,
  shop: ShopShow,
  redesign: RedesignShow,
};

/** The working display each service page is built around. Its written points are always present as plain text. */
export function Signature({ kind, items }: { kind: ServiceLook["signature"]; items: ShowcaseItems }) {
  const Show = shows[kind];
  return <Show items={items} />;
}
