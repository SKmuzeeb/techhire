import { CTAButton } from "@/components/ui/cta-button";
import { RiseText } from "@/components/motion/roll-text";
import { ProjectShowcase } from "@/components/ui/project-showcase";
import { WhatsAppButton } from "@/components/ui/whatsapp";
import { siteConfig } from "@/config/site";
import { questions } from "@/data/home";
import { projects } from "@/data/projects";
import { phoneLink } from "@/lib/contact";

/** Client work, as three cards. */
export function Work() {
  return (
    <section className="work">
      <div className="container">
        <h2><RiseText>Work we built for our clients.</RiseText></h2>
        <p>Open each one and judge for yourself.</p>
        <div className="portfolio-grid">
          {projects.map((project) => (
            <ProjectShowcase key={project.slug} slug={project.slug} title={project.name} category={project.category} description={project.short} href={`/work/${project.slug}`} status={project.status} />
          ))}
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
          <CTAButton href="/get-a-quote">Get a Fixed Price</CTAButton>
          <WhatsAppButton variant="secondary">WhatsApp Us</WhatsAppButton>
          <a href={phoneLink}>{siteConfig.contact.phone}</a>
          <a href={`mailto:${siteConfig.contact.email}`}>{siteConfig.contact.email}</a>
        </div>
      </div>
    </section>
  );
}
