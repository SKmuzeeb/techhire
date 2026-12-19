import type { Metadata } from "next";
import { Capabilities } from "@/components/sections/capabilities";
import { PageHero } from "@/components/sections/page-hero";
import { SectionHeading } from "@/components/ui/section-heading";
import { ProjectGrid } from "@/components/sections/project-grid";
import { ContactEnquiry } from "@/components/ui/contact-enquiry";

export const metadata: Metadata = { title: "Our Work: AI and Recruitment Software Projects", description: "Explore software and AI product work built by Technicians: HireTarget, Hita and Hirenzo." };

export default function WorkPage() {
  return (
    <>
      <PageHero scene="work" eyebrow="Portfolio" title="Thoughtful Engineering. Digital Experiences That Work." copy="Selected product work across recruitment, AI-supported workflows and modern web applications." breadcrumb={[{ label: "Home", href: "/" }, { label: "Our Work" }]} />
      <section className="portfolio-section"><div className="container"><SectionHeading eyebrow="Featured projects" title="Products built around people and process." /><ProjectGrid /></div></section>
      <Capabilities />
      <div className="container page-contact-wrap"><ContactEnquiry eyebrow="Create the next project" title="Have a product or platform to build?" /></div>
    </>
  );
}
