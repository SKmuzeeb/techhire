import Image from "next/image";
import Link from "next/link";
import { ArrowRight, ArrowUpRight, Check, Minus } from "lucide-react";
import { PageSheets } from "@/components/sections/pricing-sheets";
import { JsonLd } from "@/components/ui/json-ld";
import { WhatsAppButton } from "@/components/ui/whatsapp";
import { pricing, siteConfig } from "@/config/site";
import { industries } from "@/data/industries";
import { gstLine, rupees, typeMessage, yearlyLine, type WebsiteType } from "@/lib/contact";
import "@/styles/pricing.css";

const priceText = (type: WebsiteType) => (type.price ? rupees(type.price) : "Fixed price after a short call");

/** The three website types, side by side. */
export function PriceCards() {
  return (
    <div className="prices">
      <ul className="price-cards">
        {pricing.types.map((type) => (
          <li key={type.id} className={`price price-${type.id}`}>
            {type.id === "premium" && <p className="price-tag">More pages and features</p>}
            <h3>{type.name}</h3>
            <p className="price-who">{type.bestFor}</p>
            <PageSheets count={type.pages} />
            <p className={type.price ? "price-sum" : "price-sum price-call"}>{priceText(type)}</p>
            <ul>{type.includes.map((item) => <li key={item}><Check aria-hidden="true" size={18} strokeWidth={3} />{item}</li>)}</ul>
            <WhatsAppButton message={typeMessage(type)} variant="secondary">{type.price ? `Ask about ${type.name}` : "Discuss it with us"}</WhatsAppButton>
          </li>
        ))}
      </ul>
      <p className="price-notes"><span>{yearlyLine}</span><span>{gstLine}</span><span>You get one fixed price in writing before any work starts.</span></p>
    </div>
  );
}

const yes = (value: boolean) => (value ? "Yes" : "No");
const upTo = (value: number | null) => (value ? `Up to ${value}` : "As needed");
const rows: Array<[label: string, value: (type: WebsiteType) => string]> = [
  ["Price", priceText],
  ["Best for", (type) => type.bestFor],
  ["Pages", (type) => upTo(type.pages)],
  ...pricing.always.map((label): [string, () => string] => [label, () => "Yes"]),
  ["Business email addresses", (type) => upTo(type.emails)],
  ["Admin panel to change text and photos", (type) => yes(type.admin)],
  ["Google Search Console setup", (type) => yes(type.searchConsole)],
  ["Online payments", (type) => type.payments || "No"],
  ["Support for fixes", () => pricing.support],
];

/** The whole list. Roles are written out because the rows become cards on a phone. */
export function CompareTable() {
  return (
    <table className="compare" role="table">
      <thead role="rowgroup">
        <tr role="row"><th role="columnheader" scope="col">What you get</th>{pricing.types.map(({ id, name }) => <th role="columnheader" scope="col" key={id}>{name}</th>)}</tr>
      </thead>
      <tbody role="rowgroup">
        {rows.map(([label, value]) => (
          <tr role="row" key={label}>
            <th role="rowheader" scope="row">{label}</th>
            {pricing.types.map((type) => {
              const text = value(type);
              return (
                <td role="cell" key={type.id} data-label={type.name}>
                  {text === "Yes" && <Check aria-hidden="true" size={20} strokeWidth={3} />}
                  {text === "No" && <Minus aria-hidden="true" size={20} />}
                  <span className={text === "Yes" || text === "No" ? "compare-word" : undefined}>{text}</span>
                </td>
              );
            })}
          </tr>
        ))}
      </tbody>
    </table>
  );
}

/** The two fixed prices as structured data, for pages that show them. */
export function PriceData({ url }: { url: string }) {
  return (
    <JsonLd
      data={{
        "@type": "Service",
        name: "Website building",
        serviceType: "Website development",
        url: `${siteConfig.url}${url}`,
        provider: { "@id": `${siteConfig.url}/#organization` },
        areaServed: siteConfig.contact.areas.map((name) => ({ "@type": "City", name })),
        offers: pricing.types.filter((type) => type.price).map((type) => ({
          "@type": "Offer",
          name: `${type.name} website`,
          description: `${type.bestFor}. ${type.includes.join(". ")}.`,
          price: type.price,
          priceCurrency: "INR",
          url: `${siteConfig.url}/pricing`,
        })),
      }}
    />
  );
}

/** One line about money with the button that starts the conversation. */
export function PriceBand({ line, message, note = gstLine }: { line: string; message?: string; note?: string }) {
  return (
    <div className="price-band">
      <p><b>{line}</b><span>{note}</span></p>
      <div>
        <WhatsAppButton message={message} variant="secondary">Ask on WhatsApp</WhatsAppButton>
        <Link href="/pricing">See all prices <ArrowRight aria-hidden="true" size={17} /></Link>
      </div>
    </div>
  );
}

/** Three doors into the pages written for one kind of business. */
export function BusinessTypes({ title = "Made for your kind of business" }: { title?: string }) {
  return (
    <div className="biz">
      <h2>{title}</h2>
      <ul>
        {industries.map(({ slug, name, summary, picture }) => (
          <li key={slug}>
            <Link href={`/industries/${slug}`}>
              <Image src={`/images/examples/${picture}.webp`} alt="" width={900} height={900} sizes="(max-width: 900px) 100vw, 430px" />
              <span><b>{name}</b>{summary}<ArrowUpRight aria-hidden="true" size={24} /></span>
            </Link>
          </li>
        ))}
      </ul>
    </div>
  );
}
