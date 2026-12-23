import { createFileRoute } from "@tanstack/react-router";

import { Engraving } from "@/components/site/Engraving";
import { PageHero } from "@/components/site/PageHero";
import { experiments, images, site } from "@/lib/content";

const description = "Small AI experiments from Amanda Bast's workbench: some active, some brewing, some shelved.";

export const Route = createFileRoute("/lab")({
  head: () => ({
    meta: [
      { title: "AI Lab — Amanda Bast" },
      { name: "description", content: description },
      { property: "og:title", content: "AI Lab — Amanda Bast" },
      { property: "og:description", content: description },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: LabPage,
});

function LabPage() {
  return (
    <>
      <PageHero eyebrow="Experiments" title="AI Lab" intro="Small things I'm trying. Not everything survives." />
      <div className="mx-auto grid max-w-6xl gap-10 px-5 py-12 lg:grid-cols-[minmax(0,1fr)_minmax(0,2fr)]">
        <div className="frame self-start bg-card p-8 text-center">
          <Engraving
            src={images.flask}
            alt="Engraving of a bubbling flask"
            paper="card"
            priority
            className="mx-auto aspect-square w-56 max-w-full"
          />
          <a href={site.github} target="_blank" rel="noreferrer" className="link-ink text-sm font-semibold">
            Follow along on GitHub ↗
          </a>
        </div>
        <ul className="divide-y-[1.5px] divide-ink border-y-[1.5px] border-ink">
          {experiments.map((e) => (
            <li key={e.title} className="grid grid-cols-[minmax(0,1fr)_auto] gap-4 py-6">
              <div className="min-w-0">
                <h2 className="font-display text-2xl font-bold">{e.title}</h2>
                <p className="mt-1 text-muted-foreground">{e.note}</p>
              </div>
              <span className="eyebrow shrink-0 self-start border-[1.5px] border-ink px-2 py-1">{e.status}</span>
            </li>
          ))}
        </ul>
      </div>
    </>
  );
}
