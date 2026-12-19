import type { Metadata } from "next";
import { PageHero } from "@/components/sections/page-hero";
import { Cover } from "@/components/sections/inner";
import { Together } from "@/components/sections/together";
import { ContactEnquiry } from "@/components/ui/contact-enquiry";
import { siteConfig } from "@/config/site";

export const metadata: Metadata = {
  title: "About Our Software Engineering Team",
  description: "Meet Technicians: architecture, development and testing in one small team that builds, repairs and looks after websites and software.",
};

export default function AboutPage() {
  return (
    <>
      <PageHero scene="about" eyebrow="About Technicians" title="Built on Engineering. Driven by Business Outcomes." copy="A small team that designs, builds, repairs and looks after websites and business software." breadcrumb={[{ label: "Home", href: "/" }, { label: "About" }]} />
      <section className="inn container inn-split">
        <h2>Small enough to stay close. Experienced enough to handle complexity.</h2>
        <div>
          <p>Many businesses do not have a technical department. They have work to do, and they need somebody who understands the website, the software behind it and the problem in front of them.</p>
          <p>So we keep architecture, development, testing and support in one team. The people you speak to are the people doing the work. When something breaks, you do not have to explain it three times.</p>
          <p>We use AI to speed up routine steps such as drafts, checks and repetitive changes. An engineer reads the result and decides what goes into your product.</p>
        </div>
      </section>
      <section className="inn inn-tight container">
        <h2>What we believe in</h2>
        <Cover items={[
          ["Good engineers, within reach", "Growing businesses deserve direct access to the people who build, and advice in plain words."],
          ["Software that lasts", "Practical to build, easy to look after and still useful years later."],
          ["Real needs first", "We begin with the problem and choose the technology afterwards. Any stack that fits is welcome."],
        ]} />
      </section>
      <section className="inn container">
        <h2>The people doing the work</h2>
        <ul className="crew">
          {siteConfig.team.map((person) => <li key={person.name}><i aria-hidden="true">{person.initials}</i><h3>{person.name}</h3><b>{person.role}</b><p>{person.expertise}</p></li>)}
        </ul>
      </section>
      <Together />
      <div className="container page-contact-wrap"><ContactEnquiry eyebrow="Work with the team" title="Build something that moves the business." /></div>
    </>
  );
}
