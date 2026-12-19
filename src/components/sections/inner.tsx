import Image from "next/image";
import Link from "next/link";
import { ArrowRight, ArrowUpRight, Check } from "lucide-react";
import { CTAButton } from "@/components/ui/cta-button";
import type { Service } from "@/data/services";
import type { ServiceLook } from "@/data/service-looks";
import "@/styles/inner.css";
import "@/styles/signature.css";

/** Gradient cards, each with a title and one sentence. */
export function Cover({ items }: { items: ReadonlyArray<readonly [title: string, copy: string]> }) {
  return (
    <ul className={`cover ${items.length < 5 ? `cover-${items.length}` : ""}`}>
      {items.map(([title, copy]) => <li key={title}><h3>{title}</h3><p>{copy}</p></li>)}
    </ul>
  );
}

/** Service cards with the still picture of each service's opening. */
export function ServiceTiles({ items }: { items: Service[] }) {
  return (
    <ul className="tiles">
      {items.map((service) => (
        <li key={service.slug} data-service={service.slug}>
          <Link href={`/services/${service.slug}`}>
            <span className="tile-art"><Image src={`/images/openings/${service.slug}.webp`} alt="" fill sizes="(max-width: 640px) 100vw, 420px" /></span>
            <b>{service.title}</b>
            <span>{service.summary}</span>
            <ArrowUpRight aria-hidden="true" size={22} />
          </Link>
        </li>
      ))}
    </ul>
  );
}

/** "Does this sound like you?" Each answer opens the quote form with the service and the sentence filled in. */
export function Situations({ items, service, look = "cards" }: { items: string[]; service: Service["slug"]; look?: ServiceLook["fit"] }) {
  return (
    <section className="inn inn-tight container">
      <div className={`fit fit-${look}`}>
        <h2>Does this sound like you?</h2>
        <ul>
          {items.map((item) => (
            <li key={item}><Link href={`/get-a-quote?service=${service}&note=${encodeURIComponent(item)}`}><span>{item}</span><b>That is me <ArrowRight aria-hidden="true" size={19} /></b></Link></li>
          ))}
        </ul>
      </div>
    </section>
  );
}

const route = [
  ["Understand", "You explain the goal. We ask about what is missing."],
  ["Agree", "Scope and one fixed price, in writing."],
  ["Build", "Working pieces you can open and comment on."],
  ["Check", "Tested on real devices, by a person."],
  ["Hand over", "Live, documented and in your name."],
] as const;

/** How the work runs, beside what the client receives at the end. */
export function Approach({ receive, look = "card" }: { receive: string[]; look?: ServiceLook["way"] }) {
  return (
    <section className={`inn container way way-${look}`}>
      <div className="way-route">
        <h2>How we get there</h2>
        <ol>{route.map(([title, copy]) => <li key={title}><h3>{title}</h3><p>{copy}</p></li>)}</ol>
        <CTAButton href="/process" variant="secondary">See the full process</CTAButton>
      </div>
      <div className="way-receive">
        <h2>What you receive</h2>
        <ul>{receive.map((item) => <li key={item}><i aria-hidden="true"><Check size={16} strokeWidth={3} /></i>{item}</li>)}</ul>
      </div>
    </section>
  );
}

export function Faqs({ items }: { items: ReadonlyArray<readonly [question: string, answer: string]> }) {
  return (
    <section className="inn container inn-split faqs">
      <h2>Questions people ask</h2>
      <div>{items.map(([question, answer]) => <details key={question}><summary>{question}</summary><p>{answer}</p></details>)}</div>
    </section>
  );
}

/** Privacy, cookies and terms share one quiet layout. */
export function LegalText({ updated, sections }: { updated: string; sections: Array<[title: string, text: string[]]> }) {
  return (
    <article className="inn container legal">
      <p>Last updated {updated}</p>
      {sections.map(([title, text]) => <section key={title}><h2>{title}</h2>{text.map((line) => <p key={line}>{line}</p>)}</section>)}
    </article>
  );
}
