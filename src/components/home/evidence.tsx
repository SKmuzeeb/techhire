import Link from "next/link";
import { ArrowRight, ArrowUpRight } from "lucide-react";
import { CTAButton } from "@/components/ui/cta-button";
import { Lifecycle } from "@/components/home/lifecycle";
import { ProductScene } from "@/components/home/product-scene";
import { RiseText, RollText } from "@/components/motion/roll-text";
import { siteConfig } from "@/config/site";
import { care, questions, reasons, supervision } from "@/data/home";
import { projects } from "@/data/projects";

export function Reasons() {
  return (
    <section className="why">
      <div className="container why-in">
        <h2><RiseText>Why businesses choose Technicians.</RiseText></h2>
        <dl>{reasons.map(([title, copy]) => <div key={title}><dt>{title}</dt><dd>{copy}</dd></div>)}</dl>
      </div>
    </section>
  );
}

export function Supervision() {
  return (
    <section className="super">
      <div className="container">
        <div className="super-head">
          <h2><RiseText>AI drafts. People decide.</RiseText></h2>
          <p>AI takes time out of routine work. It does not take responsibility. At every stage an engineer directs it, checks it and signs it off.</p>
        </div>
        <table>
          <thead>
            <tr><th scope="col">Stage</th><th scope="col">AI helps with</th><th scope="col">A person decides</th></tr>
          </thead>
          <tbody>
            {supervision.map(([stage, ai, person]) => (
              <tr key={stage}>
                <th scope="row">{stage}</th>
                <td data-label="AI helps with">{ai}</td>
                <td data-label="A person decides">{person}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </section>
  );
}

export function FromCallToLaunch() {
  return (
    <section className="cycle">
      <div className="container">
        <div className="cycle-head">
          <h2><RiseText>From first call to live product.</RiseText></h2>
          <Link className="go" href="/process">See the full process <ArrowRight aria-hidden="true" size={17} /></Link>
        </div>
        <Lifecycle />
      </div>
    </section>
  );
}

export function Work() {
  return (
    <section className="work" data-speed>
      <div className="container">
        <div className="work-head">
          <h2><RiseText>Products we built ourselves.</RiseText></h2>
          <p>Our own live demonstration products, not client work. Open them and judge the engineering yourself.</p>
        </div>
        <div className="work-grid">
          {projects.map((project) => (
            <article key={project.slug} className={`work-item work-${project.slug}`}>
              <Link className="work-shot" href={`/work/${project.slug}`} data-tilt data-live aria-hidden="true" tabIndex={-1}>
                <ProductScene slug={project.slug} />
              </Link>
              <p className="work-meta">{project.category}<span>{project.status}</span></p>
              <h3><Link href={`/work/${project.slug}`}><RollText>{project.name}</RollText></Link></h3>
              <p className="work-copy">{project.description}</p>
              {project.liveUrl && (
                <a className="go" href={project.liveUrl} target="_blank" rel="noreferrer">
                  Open {project.name}<span className="sr"> (opens in a new tab)</span> <ArrowUpRight aria-hidden="true" size={17} />
                </a>
              )}
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

export function Care() {
  return (
    <section className="care">
      <div className="container care-in">
        <div className="care-copy">
          <h2><RiseText>Launch day is day one.</RiseText></h2>
          <p>Websites age. We keep yours updated, backed up, watched and ready to change.</p>
          <CTAButton href="/services/website-maintenance" variant="secondary">See maintenance plans</CTAButton>
        </div>
        <div className="care-month">
          <p className="care-title"><b>An example month of care</b><span>Frequency is set by your plan</span></p>
          <ul>
            {care.map((item) => (
              <li key={item.name}>
                <p><b>{item.name}</b><span>{item.copy}</span></p>
                <div aria-hidden="true">
                  {Array.from({ length: 28 }, (_, day) => <i key={day} className={item.days.includes(day + 1) ? "on" : ""} />)}
                </div>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}

export function Questions() {
  return (
    <section className="ask">
      <div className="container ask-in">
        <h2><RiseText>Good to know before you ask.</RiseText></h2>
        <div>
          {questions.map(([question, answer]) => (
            <details key={question}><summary>{question}</summary><p>{answer}</p></details>
          ))}
        </div>
      </div>
    </section>
  );
}

export function FinalCall() {
  return (
    <section className="final">
      <div className="container">
        <h2><RiseText>Tell us what you need. We’ll show you what it could be.</RiseText></h2>
        <div>
          <CTAButton href="/get-a-quote">Start Your Project</CTAButton>
          <a href={`mailto:${siteConfig.contact.email}`}>{siteConfig.contact.email}</a>
        </div>
      </div>
    </section>
  );
}
