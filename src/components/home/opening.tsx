import Link from "next/link";
import { ArrowRight, ArrowUpRight, Check } from "lucide-react";
import { CTAButton } from "@/components/ui/cta-button";
import { HomeOpening } from "@/components/home/home-opening";
import { RiseText, RollText } from "@/components/motion/roll-text";
import { siteConfig } from "@/config/site";
import { BusinessTypes, PriceCards, PriceData } from "@/components/sections/pricing";
import { WhatsAppButton } from "@/components/ui/whatsapp";
import { areaList, startsFrom } from "@/lib/contact";
import { buildServices, moreServices, trustPoints } from "@/data/home";

const { commitments } = siteConfig;

export function Hero() {
  return (
    <HomeOpening>
      <div className="container open-in">
        <p className="open-brow">Web development company in {siteConfig.contact.city}</p>
        <h1><RiseText>We Build Websites for Your Business.</RiseText></h1>
        <p className="open-lead">Shops, function halls, restaurants, boutiques and offices. One team in {siteConfig.contact.city} designs it, builds it and looks after it.</p>
        <Link className="open-price" href="/pricing">{startsFrom}<ArrowRight aria-hidden="true" size={20} /></Link>
        <div className="actions">
          <CTAButton href="/get-a-quote">Get a Fixed Price</CTAButton>
          <WhatsAppButton variant="secondary">WhatsApp Us</WhatsAppButton>
        </div>
        <p className="open-note">{commitments.heroNote}</p>
      </div>
      <ul className="container open-trust">
        {trustPoints.map((item) => <li key={item}><Check aria-hidden="true" size={16} />{item}</li>)}
      </ul>
    </HomeOpening>
  );
}

/** The three prices, right after the opening. */
export function Prices() {
  return (
    <section className="home-prices">
      <PriceData url="/" />
      <div className="container">
        <h2><RiseText>{startsFrom}</RiseText></h2>
        <p>Three clear types. Choose by what your website must do, not by long lists.</p>
        <PriceCards />
        <Link className="go" href="/pricing">Compare everything, side by side <ArrowRight aria-hidden="true" size={17} /></Link>
      </div>
    </section>
  );
}

export function ForYourBusiness() {
  return <section className="home-biz"><div className="container"><BusinessTypes /></div></section>;
}

export function StartSafely() {
  return (
    <section className="start" data-progress="through">
      <svg className="start-line" viewBox="0 0 1440 1000" preserveAspectRatio="none" aria-hidden="true">
        <path pathLength="1" d="M-40 120C300 40 520 130 470 330S120 520 330 660s560-250 800-130 130 330-120 320S900 1010 1500 960" />
      </svg>
      <div className="container">
        <h2><RiseText>I need a website for my business. How does it work?</RiseText></h2>
        <ol className="start-steps">
          {commitments.steps.map((step) => (
            <li key={step.title}><h3>{step.title}</h3><p>{step.copy}</p></li>
          ))}
        </ol>
        <p className="start-areas">We are in {siteConfig.contact.city} and work with businesses in {areaList}. Most of it happens by phone and WhatsApp.</p>
      </div>
    </section>
  );
}

export function Services() {
  return (
    <section className="serve">
      <div className="container">
        <h2><RiseText>What do you need?</RiseText></h2>
        <ul className="serve-build">
          {buildServices.map((service) => (
            <li key={service.href}>
              <Link href={service.href}>
                <b><RollText>{service.title}</RollText></b>
                <span>{service.copy}</span>
                <ArrowUpRight aria-hidden="true" size={26} strokeWidth={1.6} />
              </Link>
            </li>
          ))}
        </ul>
        <ul className="serve-more">
          {moreServices.map(([title, href]) => <li key={href}><Link href={href}>{title}</Link></li>)}
        </ul>
      </div>
    </section>
  );
}
