import { createFileRoute } from "@tanstack/react-router";

import { PageHero } from "@/components/site/PageHero";
import { ProjectCard } from "@/components/site/ProjectCard";
import { projects, site } from "@/lib/content";

const description = "Case studies of AI tools Amanda Bast has designed for real work.";

export const Route = createFileRoute("/work/")({
  head: () => ({
    meta: [
      { title: "Work — Amanda Bast" },
      { name: "description", content: description },
      { property: "og:title", content: "Work — Amanda Bast" },
      { property: "og:description", content: description },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: WorkPage,
});

function WorkPage() {
  return (
    <>
      <PageHero eyebrow="Selected work" title="Work" intro="Things I've built, and what building them taught me." />
      <div className="mx-auto max-w-6xl px-5 py-12">
        <div className="grid gap-10 md:grid-cols-2">
          {projects.map((p, i) => (
            <ProjectCard key={p.slug} project={p} priority={i === 0} />
          ))}
        </div>
        <p className="mt-12 border-t-[1.5px] border-ink pt-6 text-muted-foreground">
          More of what I build lives on{" "}
          <a href={site.github} target="_blank" rel="noreferrer" className="link-ink font-semibold text-foreground">
            GitHub ↗
          </a>
        </p>
      </div>
    </>
  );
}
