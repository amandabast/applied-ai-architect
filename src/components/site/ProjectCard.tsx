import { Link } from "@tanstack/react-router";

import type { Project } from "@/lib/content";
import { cn } from "@/lib/utils";

import { Engraving } from "./Engraving";

type Props = {
  project: Project;
  priority?: boolean;
  linked?: boolean;
  /** Smaller card for grids that show many projects at once. */
  compact?: boolean;
};

export function ProjectCard({ project, priority = false, compact = false, linked = true }: Props) {
  const body = (
    <>
      <Engraving
        src={project.image}
        alt={project.imageAlt}
        priority={priority}
        className={cn(
          "w-full border-[1.5px] border-ink",
          compact ? "aspect-[3/2]" : "aspect-[16/9]",
        )}
      />
      <p className={cn("eyebrow text-primary", compact ? "mt-3 text-[0.65rem]" : "mt-4")}>
        {project.category}
      </p>
      <h3
        className={cn(
          "mt-1 font-display font-bold group-hover:text-primary",
          compact ? "text-lg leading-tight" : "text-2xl sm:text-3xl",
        )}
      >
        {project.title}
      </h3>
      <p className={cn("mt-1 text-muted-foreground", compact && "text-sm")}>{project.summary}</p>
    </>
  );
  const linkLabel = cn("mt-2 inline-block font-semibold", compact ? "text-xs" : "text-sm");

  if (!linked && !project.comingSoon) return <article>{body}</article>;

  if (project.comingSoon) {
    return (
      <article>
        {body}
        <span className={cn(linkLabel, "eyebrow text-muted-foreground")}>Coming soon</span>
      </article>
    );
  }

  return (
    <article>
      <Link to="/work/$slug" params={{ slug: project.slug }} className="group block">
        {body}
        <span className={cn(linkLabel, "link-ink")}>View case study ↗</span>
      </Link>
    </article>
  );
}
