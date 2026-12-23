import { Link } from "@tanstack/react-router";

import type { Project } from "@/lib/content";

import { Engraving } from "./Engraving";

export function ProjectCard({ project, priority = false }: { project: Project; priority?: boolean }) {
  return (
    <article>
      <Link to="/work/$slug" params={{ slug: project.slug }} className="group block">
        <Engraving
          src={project.image}
          alt={project.imageAlt}
          priority={priority}
          className="aspect-[16/9] w-full border-[1.5px] border-ink"
        />
        <h3 className="mt-4 font-display text-2xl font-bold group-hover:text-primary sm:text-3xl">
          {project.title}
        </h3>
        <p className="mt-1 text-muted-foreground">{project.summary}</p>
        <span className="link-ink mt-2 inline-block text-sm font-semibold">View case study ↗</span>
      </Link>
    </article>
  );
}
