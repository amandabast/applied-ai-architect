import { Link } from "@tanstack/react-router";

import type { Project } from "@/lib/content";
import { cn } from "@/lib/utils";

import { Engraving } from "./Engraving";

type Props = {
  project: Project;
  priority?: boolean;
  /** Smaller card for grids that show many projects at once. */
  compact?: boolean;
};

export function ProjectCard({ project, priority = false, compact = false }: Props) {
  return (
    <article>
      <Link to="/work/$slug" params={{ slug: project.slug }} className="group block">
        <Engraving
          src={project.image}
          alt={project.imageAlt}
          priority={priority}
          className={cn("w-full border-[1.5px] border-ink", compact ? "aspect-[3/2]" : "aspect-[16/9]")}
        />
        <h3
          className={cn(
            "font-display font-bold group-hover:text-primary",
            compact ? "mt-3 text-lg leading-tight" : "mt-4 text-2xl sm:text-3xl",
          )}
        >
          {project.title}
        </h3>
        <p className={cn("mt-1 text-muted-foreground", compact && "text-sm")}>{project.summary}</p>
        <span className={cn("link-ink mt-2 inline-block font-semibold", compact ? "text-xs" : "text-sm")}>
          View case study ↗
        </span>
      </Link>
    </article>
  );
}
