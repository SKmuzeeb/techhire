import type { Metadata } from "next";
import { PageHero } from "@/components/sections/page-hero";
import { LegalText } from "@/components/sections/inner";
import { pricing, siteConfig } from "@/config/site";
import { gstLine } from "@/lib/contact";

export const metadata: Metadata = { title: "Terms and Conditions", description: "The terms for using the Technicians website, and how project agreements are made." };

export default function TermsPage() {
  return (
    <>
      <PageHero scene="terms" eyebrow="Legal" title="Terms and Conditions." copy="The terms for using this website, and how project agreements are made." breadcrumb={[{ label: "Home", href: "/" }, { label: "Terms and Conditions" }]} />
      <LegalText updated="20 December 2026" sections={[
        ["Using this website", ["The website describes our services in general. Reading it or sending a form does not create a contract. Please do not misuse the site, try to break into it or send automated messages through the forms."]],
        ["Project agreements", ["Work begins after both sides accept a written agreement. It sets out the scope, the price, the schedule, the payments, who approves what and who owns the result. If this page and your agreement differ, your agreement applies."]],
        ["Changes to the work", ["If the scope changes, we write down the change and its price before doing it."]],
        ["Other companies' charges", ["In our Standard, Premium and Custom websites, the domain name and hosting are included for the first year. After that they are renewed every year, and the cost is written in your agreement.", "Other outside services, such as payment providers, adverts and paid licences, are paid to those companies unless your agreement says they are included."]],
        ["Prices on this website", ["Prices are in Indian rupees and describe what each website type includes. The price in your written agreement is the one that counts.", gstLine]],
        ["Support for fixes", [`If something that we built stops working as agreed, we repair it, for ${pricing.support}. New pages, features and text are changes to the work.`]],
        ["Search results and performance", ["We do not guarantee search positions, visitor numbers, sales or uninterrupted service, because these depend on things outside our control."]],
        ["Content and names", ["The text, design and logo of this website belong to us. Names and logos of other products belong to their owners."]],
        ["Questions", [`Write to ${siteConfig.contact.email}.`]],
      ]} />
    </>
  );
}
