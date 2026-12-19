"use client";

import { useState } from "react";
import { ProjectShowcase } from "@/components/ui/project-showcase";
import { projects, type ProjectTag } from "@/data/projects";
import "@/styles/inner.css";

const filters: Array<ProjectTag | "All work"> = ["All work", "AI product", "Recruitment", "For candidates"];

export function ProjectGrid() {
  const [filter, setFilter] = useState<(typeof filters)[number]>("All work");
  return (
    <>
      <div className="filter" role="group" aria-label="Project type" style={{ marginBottom: 34 }}>
        {filters.map((item) => <button type="button" key={item} aria-pressed={filter === item} onClick={() => setFilter(item)}>{item}</button>)}
      </div>
      <div className="portfolio-grid">
        {projects.filter((project) => filter === "All work" || project.tags.includes(filter)).map((project) => (
          <ProjectShowcase key={project.slug} slug={project.slug} title={project.name} category={project.category} description={project.description} href={`/work/${project.slug}`} status={project.status} />
        ))}
      </div>
    </>
  );
}
