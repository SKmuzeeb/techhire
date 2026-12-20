import type { Metadata } from "next";
import Link from "next/link";
import { PageHero } from "@/components/sections/page-hero";
import { PriceFinder } from "@/components/sections/price-finder";
import { BusinessTypes, CompareTable, PriceCards, PriceData } from "@/components/sections/pricing";
import { Faqs } from "@/components/sections/inner";
import { ContactEnquiry } from "@/components/ui/contact-enquiry";
import { pricing } from "@/config/site";
import { areaList, gstLine, lowestPrice, premiumPrice, startsFrom, yearlyLine } from "@/lib/contact";

const [standard, premium, custom] = pricing.types;

export const metadata: Metadata = {
  title: `Website Cost in India: Clear Prices from ${lowestPrice}`,
  description: `${standard.name} ${lowestPrice} for up to ${standard.pages} pages, ${premium.name} ${premiumPrice} for up to ${premium.pages}. Domain and hosting for the first year included. Compare every detail.`,
};

/** What raises a price, each with an everyday example. */
const moves = [
  ["More pages", "Home, About, Services, Gallery and Contact are 5 pages. Add one page for each of your 6 services and you have 11.", `${standard.name} to ${premium.name}`],
  ["Changing it yourself", "You want to put up a new offer on Friday evening without asking anyone. That needs an admin panel.", `${standard.name} to ${premium.name}`],
  ["Taking payments", "A school collects fees, or a hall takes the booking amount. One payment provider is connected.", `${standard.name} to ${premium.name}`],
  ["Selling products", "Forty sarees with sizes, stock and delivery is a shop, not a page with pictures.", custom.name],
  ["Booking and billing", "Two families must never get the same date. The website has to check before it says yes.", custom.name],
  ["A second language", "Telugu and English means each page is written, checked and changed twice.", "We tell you first"],
] as const;

const notIncluded = [
  ["Photography and logo design", "Your own photos are fine. If you need a photographer or a logo, we agree it separately."],
  ["Long texts and translation", "We put your words in order. Writing many pages from nothing, or in a second language, is extra work."],
  ["Adverts", "Google, Instagram and Facebook adverts are paid to those companies."],
  ["New wishes after the price is agreed", "Always possible. You see the cost of each one before we make it."],
] as const;

const faqs = [
  ["How much does a website cost in India?", `Prices differ a lot, because people compare different things. With us, a business website is ${lowestPrice} for up to ${standard.pages} pages and ${premiumPrice} for up to ${premium.pages} pages with an admin panel and online payments. Online shops, booking and billing get a fixed price after a short call.`],
  ["What does a 5-page website cost?", `${lowestPrice}. That is the ${standard.name} type: up to ${standard.pages} pages, domain name and hosting for the first year, WhatsApp and call buttons, an enquiry form, up to ${standard.emails} business email addresses, basic SEO and support for fixes for ${pricing.support}.`],
  ["How long does it take?", pricing.delivery ? `A ${standard.name} website normally takes ${pricing.delivery} from the day we have your text and photos. Your written price has the date.` : "It depends on the number of pages and on how soon we have your text and photos. We do not guess here. Your written price comes with a schedule, and we tell you early if something moves it."],
  ["Who owns the website?", "You do. The website, the domain and the hosting account are in your name, unless we agree something else in writing. If you ever leave, you take them with you."],
  ["What do I pay after the first year?", yearlyLine],
  ["Can I start with Standard and change to Premium later?", "Yes. Your pages, address and design stay. We add the admin panel, payments or more pages, and you get a price for the difference first."],
  ["What does support for fixes mean?", `If something that we built stops working as agreed, we repair it, for ${pricing.support}. New pages, new features and new text are changes, not fixes, and we tell you the cost first.`],
  ["Is GST included?", gstLine],
] as const;

export default function PricingPage() {
  return (
    <>
      <PriceData url="/pricing" />
      <PageHero scene="pricing" eyebrow="Pricing" title={`${startsFrom}.`} copy={`Three clear types for shops, halls, restaurants and offices in ${areaList}, and anywhere you can take a call. The price you agree is the price you pay.`} breadcrumb={[{ label: "Home", href: "/" }, { label: "Pricing" }]} primaryHref="/get-a-quote" primaryLabel="Get a fixed price" secondaryHref="#compare" secondaryLabel="Compare all three" />

      <section className="inn inn-tight container">
        <h2>Choose by what it must do</h2>
        <PriceCards />
      </section>

      <section className="inn container">
        <h2>Not sure? Answer two things</h2>
        <PriceFinder />
      </section>

      <section className="inn container" id="compare">
        <h2>Everything, side by side</h2>
        <CompareTable />
      </section>

      <section className="inn container">
        <h2>What makes the price go up</h2>
        <ul className="moves">
          {moves.map(([title, example, result]) => <li key={title}><h3>{title}</h3><p>{example}</p><b>{result}</b></li>)}
        </ul>
      </section>

      <section className="inn container">
        <div className="ledger">
          <div>
            <h2>What is not included</h2>
            <dl>{notIncluded.map(([title, copy]) => <div key={title}><dt>{title}</dt><dd>{copy}</dd></div>)}</dl>
          </div>
          <div>
            <h2>What you pay again every year</h2>
            <dl>
              <div><dt>Domain and hosting</dt><dd>{yearlyLine}</dd></div>
              <div><dt>Payment provider</dt><dd>Only if you take payments online. The provider keeps a small part of each payment. Razorpay, for example, <a href="https://razorpay.com/pricing/" target="_blank" rel="noopener noreferrer">lists 2% plus GST on that fee</a>, so ₹23.60 on a payment of ₹1,000.</dd></div>
              <div><dt>Website care, if you want it</dt><dd>Support for fixes is included for {pricing.support}. <Link href="/services/website-maintenance">Website care</Link> is for updates, new text and regular checks.</dd></div>
            </dl>
          </div>
        </div>
      </section>

      <Faqs items={faqs} />
      <section className="inn container"><BusinessTypes /></section>
      <div className="container page-contact-wrap"><ContactEnquiry eyebrow="One fixed price, in writing" title="Tell us what you need. Get your price." copy="We read it, ask what is missing and write down what is included. Nothing starts before you say yes." /></div>
    </>
  );
}
