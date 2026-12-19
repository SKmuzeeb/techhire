import type { Metadata } from "next";
import { PageHero } from "@/components/sections/page-hero";
import { ContactEnquiry } from "@/components/ui/contact-enquiry";
import "@/styles/inner.css";

export const metadata: Metadata = { title: "Any Technology Stack, Chosen for Your Project", description: "Technicians builds and repairs websites and web applications on the stack that fits: your existing system, or one we recommend and explain." };

const groups = [
  ["What people see", "Pages and screens, on any device.", [["Websites", "Plain HTML and CSS, WordPress, Next.js, React, Vue and others"], ["Web applications", "Dashboards, portals and tools people use all day"], ["Online shops", "Product pages, carts and connections to payment providers"], ["Design systems", "One set of parts, so every page matches"]]],
  ["What happens behind it", "Rules, logins and connections.", [["Server code", "Node.js, Python, PHP, Java, .NET and others"], ["APIs", "Lets your systems talk to each other"], ["Sign-in", "Decides who may enter and what they may do"], ["Background work", "Emails, reports and imports that run by themselves"]]],
  ["Where information lives", "Records you can trust.", [["Databases", "PostgreSQL, MySQL, MongoDB and others, chosen by the data"], ["Data checks", "Wrong or missing values are stopped at the door"], ["Moving data", "From spreadsheets and old systems, with a rehearsal"], ["Backups", "Copies that are tested by restoring them"]]],
  ["How it goes live", "The same careful steps every time.", [["Hosting", "The cloud or hosting company that suits you, in your account"], ["Automatic releases", "Build, test and publish without copying files"], ["Settings and secrets", "Passwords stay out of the code"], ["Monitoring", "We hear about a problem when it starts"]]],
] as const;

const rules = ["People get only the access they need", "Every form checks what it receives", "Every change is recorded and can be undone", "Pages work with a keyboard and a screen reader", "Documentation is part of the job", "No tool is used only because it is new"];

export default function TechnologyPage() {
  return (
    <>
      <PageHero scene="technology" eyebrow="Technology" title="Any Stack. Strong Engineering Foundations." copy="Already have a system? We work with what it is built on. Starting fresh? We recommend a stack that fits and tell you why." breadcrumb={[{ label: "Home", href: "/" }, { label: "Technology" }]} />
      <section className="inn container">
        <ul className="tools">
          {groups.map(([title, copy, items]) => (
            <li key={title}><h2>{title}</h2><p>{copy}</p><dl>{items.map(([name, use]) => <div key={name}><dt>{name}</dt><dd>{use}</dd></div>)}</dl></li>
          ))}
        </ul>
      </section>
      <section className="inn container inn-split">
        <h2>Rules we keep, whatever the tool.</h2>
        <ul className="rules">{rules.map((rule) => <li key={rule}>{rule}</li>)}</ul>
      </section>
      <div className="container page-contact-wrap"><ContactEnquiry eyebrow="Technical advice" title="Already have a system? Show us what it runs on." /></div>
    </>
  );
}
