import type { Metadata } from "next";
import { PageHero } from "@/components/sections/page-hero";
import { LegalText } from "@/components/sections/inner";

export const metadata: Metadata = { title: "Cookie Policy", description: "What the Technicians website stores in your browser, and how to change your choice." };

export default function CookiePolicyPage() {
  return (
    <>
      <PageHero scene="cookies" eyebrow="Legal" title="Cookie Policy." copy="What this website stores in your browser, and how to change it." breadcrumb={[{ label: "Home", href: "/" }, { label: "Cookie Policy" }]} />
      <LegalText updated="19 December 2026" sections={[
        ["Essential storage", ["If this website shows a cookie notice, it saves your answer in your browser so it does not ask again. Nothing else is needed for the website to work."]],
        ["Analytics", ["If analytics are switched on for this website, they start only after you choose \"Accept optional\". They help us see which pages are read. If you choose \"Essential only\", they are not loaded."]],
        ["Changing your choice", ["Clear the site data for this website in your browser settings and open it again. If a notice applies, it will ask once more."]],
      ]} />
    </>
  );
}
