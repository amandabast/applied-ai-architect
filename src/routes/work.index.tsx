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

const categoryNames = {
  ITSM: "IT service management",
  SDLC: "Software delivery",
} as const;

function WorkPage() {
  return (
    <>
      <PageHero eyebrow="Selected work" title="Work" intro="Things I've built, and what building them taught me." />
      <div className="mx-auto max-w-6xl px-5 py-12">
        {(["ITSM", "SDLC"] as const).map((category) => (
          <section key={category} className="mb-14">
            <div className="flex items-center gap-4">
              <h2 className="eyebrow text-base">{categoryNames[category]}</h2>
              <span className="h-[1.5px] flex-1 bg-ink" />
            </div>
            <div className="mt-6 grid gap-x-8 gap-y-10 sm:grid-cols-2 lg:grid-cols-3">
              {projects
                .filter((p) => p.category === category)
                .map((p) => (
                  <ProjectCard key={p.slug} project={p} priority={category === "ITSM"} />
                ))}
            </div>
          </section>
        ))}
        <p className="border-t-[1.5px] border-ink pt-6 text-muted-foreground">
          More of what I build lives on{" "}
          <a href={site.github} target="_blank" rel="noreferrer" className="link-ink font-semibold text-foreground">
            GitHub ↗
          </a>
        </p>
      </div>
    </>
  );
}
