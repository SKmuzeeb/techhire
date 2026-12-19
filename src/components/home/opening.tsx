import Link from "next/link";
import { ArrowRight, ArrowUpRight, Check } from "lucide-react";
import { CTAButton } from "@/components/ui/cta-button";
import { HeroParts } from "@/components/home/hero-parts";
import { HomeOpening } from "@/components/home/home-opening";
import { RiseText, RollText } from "@/components/motion/roll-text";
import { OperationsDemo } from "@/components/home/operations-demo";
import { siteConfig } from "@/config/site";
import { buildServices, roleNotes, runServices, trustPoints } from "@/data/home";

const { commitments } = siteConfig;

export function Hero() {
  return (
    <HomeOpening>
      <div className="container open-in">
        <p className="open-brow">AI-Driven Engineering. Human Expertise.</p>
        <h1><RiseText>Your Vision. Our Engineering. Delivered Faster.</RiseText></h1>
        <p className="open-lead">We design, build and look after business websites and software, with experienced engineers and AI-assisted workflows.</p>
        <div className="actions">
          <CTAButton href="/get-a-quote">Start Your Project</CTAButton>
          <CTAButton href="/services" variant="secondary" arrow={false}>Explore Our Services</CTAButton>
        </div>
        <p className="open-note">{commitments.heroNote}</p>
      </div>
      <ul className="container open-trust">
        {trustPoints.map((item) => <li key={item}><Check aria-hidden="true" size={16} />{item}</li>)}
      </ul>
    </HomeOpening>
  );
}

export function StartSafely() {
  return (
    <section className="start" data-progress="through">
      <svg className="start-line" viewBox="0 0 1440 1000" preserveAspectRatio="none" aria-hidden="true">
        <path pathLength="1" d="M-40 120C300 40 520 130 470 330S120 520 330 660s560-250 800-130 130 330-120 320S900 1010 1500 960" />
      </svg>
      <div className="container">
        <h2><RiseText>Know the price before you start.</RiseText></h2>
        <ol className="start-steps">
          {commitments.steps.map((step) => (
            <li key={step.title}><h3>{step.title}</h3><p>{step.copy}</p></li>
          ))}
        </ol>
        <dl className="start-promises">
          {commitments.promises.map((promise) => (
            <div key={promise.title}><dt>{promise.title}</dt><dd>{promise.copy}</dd></div>
          ))}
        </dl>
      </div>
    </section>
  );
}

export function Makers() {
  return (
    <section className="makers">
      <div className="container makers-in">
        <div className="makers-side">
          <h2><RiseText>Four disciplines. One table.</RiseText></h2>
          <HeroParts as="div" className="makers-ring" scene="disciplines" />
        </div>
        <div>
          <p className="lead">
            Architecture, engineering, testing and support often live in different companies. Ours sit together, so nothing is lost in a handover.
          </p>
          <ul>
            {siteConfig.team.filter((member) => roleNotes[member.role]).map((member) => (
              <li key={member.name}>
                <b>{member.name}</b>
                <span>{member.role}</span>
                <p>{roleNotes[member.role]}</p>
              </li>
            ))}
          </ul>
          <Link className="go" href="/about">Meet the team <ArrowRight aria-hidden="true" size={17} /></Link>
        </div>
      </div>
    </section>
  );
}

export function Services() {
  return (
    <section className="serve">
      <div className="container">
        <h2><RiseText>Build it. Run it. Grow it.</RiseText></h2>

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

        <ul className="serve-run">
          {runServices.map((service) => (
            <li key={service.href}>
              <p className="serve-proof">{service.steps.map((step) => <code key={step}>{step}</code>)}</p>
              <h3><Link href={service.href}>{service.title}</Link></h3>
              <p>{service.copy}</p>
            </li>
          ))}
        </ul>

        <div className="serve-grow">
          <Link href="/services/seo-optimization">
            <div className="serp" aria-hidden="true">
              <span>yourcompany.com › services</span>
              <b>A clear title that matches the search</b>
              <p>A description written for the person reading it, on a page search engines can crawl, understand and index.</p>
            </div>
            <h3>Google SEO and Optimization</h3>
            <p>Make every page easier to find and easier to choose.</p>
          </Link>
          <Link href="/services/ai-automation">
            <div className="flow" aria-hidden="true">
              <span>Invoice arrives</span><span>AI reads it</span>
              <span className="flow-person">A person approves</span><span>Entry is posted</span>
            </div>
            <h3>AI Integration and Automation</h3>
            <p>Hand the repetitive part to AI. Keep the decision with your team.</p>
          </Link>
        </div>
      </div>
    </section>
  );
}

export function CustomSoftware() {
  return (
    <section className="custom">
      <div className="container">
        <div className="custom-head">
          <h2><RiseText>Software shaped like your business.</RiseText></h2>
          <div>
            <p>Off-the-shelf tools make you work their way. Press Approve and watch one request travel through a system built around yours.</p>
            <Link className="go" href="/services/custom-web-applications">
              Custom web applications <ArrowRight aria-hidden="true" size={17} />
            </Link>
          </div>
        </div>
      </div>
      <div className="custom-stage" data-progress="enter"><OperationsDemo /></div>
    </section>
  );
}
