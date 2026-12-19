import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { ProductLogo } from "@/components/ui/product-logo";
import type { Project } from "@/data/projects";

type ProjectShowcaseProps = {
  slug: Project["slug"];
  title: string;
  category: string;
  description: string;
  href: string;
  status?: string;
};

export function ProjectShowcase({
  slug,
  title,
  category,
  description,
  href,
  status = "Demonstration project",
}: ProjectShowcaseProps) {
  return (
    <article className="project-showcase">
      <ProductLogo slug={slug} />
      <div className="project-showcase-meta">
        <p>{category}</p>
        <span>{status}</span>
      </div>
      <h3>{title}</h3>
      <p>{description}</p>
      <Link className="text-link" href={href}>
        View project <ArrowUpRight aria-hidden="true" size={16} />
      </Link>
    </article>
  );
}
