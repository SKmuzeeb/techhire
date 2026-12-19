import type { Metadata } from "next";
import { PageHero } from "@/components/sections/page-hero";
import { ContactEnquiry } from "@/components/ui/contact-enquiry";
import "@/styles/inner.css";

export const metadata: Metadata = { title: "Our Software Development Process in Seven Stages", description: "How a project runs at Technicians: discovery, architecture, design, development, testing, launch and support, with your approval at each stage." };

const stages = [
  ["Discovery", "We talk about the goal, the people who will use it and what is in the way today.", "Solution lead", "A short summary and a list of priorities", "Scope and fixed price, before work begins"],
  ["Architecture", "We decide how the parts fit together: pages, data, connections and hosting.", "Solution architect", "An overview with the main decisions explained", "The technical direction"],
  ["Design", "We shape the content and the screens, starting with the one that matters most.", "Design and engineering", "Screens for phone and desktop", "The look and the main steps"],
  ["Development", "We build in stages, so you can open and try real pieces early.", "Senior and full-stack developers", "Working software after each stage", "Each stage, and any change to the scope"],
  ["Testing", "We check behaviour, speed, accessibility and unusual input on real devices.", "QA engineer", "A list of what was tested and fixed", "That it is ready to go live"],
  ["Launch", "We connect the domain, publish in planned steps and check everything again.", "Engineering", "The live product and a release checklist", "The day and time"],
  ["Support", "We look after updates, backups and questions, or hand over to your team.", "Support team", "A record of every change", "The care plan, if you want one"],
];

export default function ProcessPage() {
  return (
    <>
      <PageHero scene="process" eyebrow="Our Process" title="Clear Thinking. Structured Engineering. Confident Delivery." copy="Seven stages. At each one you know who is responsible, what you get and what you approve." breadcrumb={[{ label: "Home", href: "/" }, { label: "Our Process" }]} />
      <section className="inn container">
        <ol className="stages">
          {stages.map(([title, happens, owner, receives, approve], index) => (
            <li key={title}>
              <b aria-hidden="true">{index + 1}</b>
              <div><h2>{title}</h2><p>{happens}</p></div>
              <dl>
                <div><dt>Led by</dt><dd>{owner}</dd></div>
                <div><dt>You get</dt><dd>{receives}</dd></div>
                <div><dt>You approve</dt><dd>{approve}</dd></div>
              </dl>
            </li>
          ))}
        </ol>
      </section>
      <div className="container page-contact-wrap"><ContactEnquiry eyebrow="Start with discovery" title="The first stage is a conversation." /></div>
    </>
  );
}
