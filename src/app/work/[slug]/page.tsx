import type { Metadata } from "next";
import "@/styles/signature.css";
import Image from "next/image";
import { notFound } from "next/navigation";
import { PageHero } from "@/components/sections/page-hero";
import { Cover } from "@/components/sections/inner";
import { ContactEnquiry } from "@/components/ui/contact-enquiry";
import { projects } from "@/data/projects";

type Props = { params: Promise<{ slug: string }> };

export function generateStaticParams() {
  return projects.map((project) => ({ slug: project.slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const project = projects.find((item) => item.slug === slug);
  return project ? { title: `${project.name}: ${project.category}`, description: project.description } : {};
}

export default async function CaseStudyPage({ params }: Props) {
  const { slug } = await params;
  const project = projects.find((item) => item.slug === slug);
  if (!project) notFound();
  return (
    <div data-project={project.slug}>
      <PageHero scene={project.slug} eyebrow={project.category} title={project.name} copy={project.description} breadcrumb={[{ label: "Home", href: "/" }, { label: "Our Work", href: "/work" }, { label: project.name }]} primaryHref={project.liveUrl || "/get-a-quote"} primaryLabel={project.liveUrl ? `Visit ${project.name}` : "Start a project"} />
      <section className="inn container">
        <div className="case-shot"><Image src={project.image.src} alt={project.image.alt} width={1920} height={1200} /></div>
        <div className="case-pair">
          <div><h2>The problem</h2><p>{project.problem}</p></div>
          <div><h2>What we built</h2><p>{project.solution}</p></div>
        </div>
      </section>
      <section className="inn inn-tight container">
        <h2>Inside {project.name}</h2>
        <Cover items={project.features} />
      </section>
      <section className="inn inn-tight container inn-split">
        <h2>Made with</h2>
        <ul className="case-made">{project.stack.map((item) => <li key={item}>{item}</li>)}</ul>
      </section>
      <div className="container page-contact-wrap"><ContactEnquiry eyebrow="Start yours" title="Have a product like this in mind?" /></div>
    </div>
  );
}
