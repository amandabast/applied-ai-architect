import { createFileRoute, Link } from "@tanstack/react-router";

import { Engraving } from "@/components/site/Engraving";
import { Checker, Moon, Star } from "@/components/site/Ornaments";
import { ProjectCard } from "@/components/site/ProjectCard";
import { highlights, images, projects, publishedEssays, site } from "@/lib/content";

// The home route ships no og:image, so serve-time hosting can inject the
// project's social preview (explicit og:image or latest screenshot).
export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "Amanda Bast — Applied AI Architect" },
      { name: "description", content: site.tagline },
      { property: "og:title", content: "Amanda Bast — Applied AI Architect" },
      { property: "og:description", content: site.tagline },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: Index,
});

// The home page features at most this many projects; the rest live on /work.
const FEATURED_COUNT = 6;

function Index() {
  return (
    <>
      <section className="bg-paper px-5 pt-4 pb-12 text-center">
        <Moon className="mx-auto h-16 text-ink sm:h-20" />
        <h1 className="mt-2 flex items-center justify-center gap-3 font-blackletter leading-none sm:gap-6">
          <Star className="hidden size-5 sm:block" />
          <span className="text-[clamp(3.4rem,14vw,9.5rem)]">{site.name}</span>
          <Star className="hidden size-5 sm:block" />
        </h1>
        <p className="eyebrow mt-4 text-sm tracking-[0.3em]">{site.role}</p>
        <p className="mx-auto mt-4 max-w-xl font-display text-xl italic sm:text-2xl">
          {site.tagline}
        </p>
      </section>
      <Checker />

      <div className="mx-auto grid max-w-6xl gap-10 px-5 py-12 lg:grid-cols-[minmax(0,1.9fr)_minmax(0,1fr)]">
        <section aria-labelledby="selected-work">
          <div className="flex items-center gap-4">
            <h2 id="selected-work" className="eyebrow text-base">
              Selected work
            </h2>
            <span className="h-[1.5px] flex-1 bg-ink" />
            <Link to="/work" className="link-ink text-sm font-semibold">
              Full library ↗
            </Link>
          </div>
          <div className="mt-6 grid grid-cols-2 gap-x-5 gap-y-8 md:grid-cols-3">
            {projects.slice(0, FEATURED_COUNT).map((p, i) => (
              <ProjectCard key={p.slug} project={p} priority={i < 3} compact />
            ))}
          </div>
          <Link
            to="/work"
            className="mt-8 block border-[1.5px] border-ink px-6 py-3 text-center text-sm font-semibold hover:bg-ink hover:text-ink-foreground"
          >
            Browse the full library of AI work ↗
          </Link>
        </section>

        <aside className="frame self-start bg-card p-8 text-center">
          <h2 className="font-display text-4xl font-medium">AI Lab</h2>
          <Engraving
            src={images.flask}
            alt="Engraving of a bubbling flask"
            paper="card"
            className="mx-auto mt-2 aspect-square w-48"
          />
          <Link to="/lab" className="link-ink text-sm font-semibold">
            Explore experiments ↗
          </Link>

          <div className="my-8 flex items-center gap-3 text-ink" aria-hidden="true">
            <span className="h-[1.5px] flex-1 bg-ink" />
            <Star className="size-3" />
            <span className="h-[1.5px] flex-1 bg-ink" />
          </div>

          <h2 className="font-display text-4xl font-medium">Writing</h2>
          <Engraving
            src={images.moth}
            alt="Engraving of a luna moth"
            paper="card"
            className="mx-auto mt-2 aspect-square w-48"
          />
          {publishedEssays[0] && (
            <Link
              to="/writing/$slug"
              params={{ slug: publishedEssays[0].slug }}
              className="link-ink text-sm font-semibold"
            >
              {publishedEssays[0].title} ↗
            </Link>
          )}
        </aside>
      </div>

      <section className="border-y-[1.5px] border-ink bg-primary text-primary-foreground">
        <div className="mx-auto max-w-6xl px-5 py-12">
          <h2 className="eyebrow text-base">By the numbers</h2>
          <p className="mt-4 max-w-3xl font-display text-2xl leading-snug sm:text-3xl">
            {site.intro}
          </p>
          <dl className="mt-8 grid gap-8 sm:grid-cols-2 lg:grid-cols-4">
            {highlights.map((h) => (
              <div key={h.figure}>
                <dt className="font-display text-5xl font-bold sm:text-6xl">{h.figure}</dt>
                <dd className="mt-2 text-sm leading-relaxed opacity-90">{h.label}</dd>
              </div>
            ))}
          </dl>
          <Link
            to="/about"
            className="mt-8 inline-block text-sm font-semibold underline underline-offset-4"
          >
            Read the full résumé ↗
          </Link>
        </div>
      </section>
    </>
  );
}
