import { pageMeta } from "@/lib/page-meta";
import { createFileRoute, Link } from "@tanstack/react-router";

import { Engraving } from "@/components/site/Engraving";
import { PageHero } from "@/components/site/PageHero";
import { essays, images } from "@/lib/content";

const description = "Essays by Amanda Bast on where rules end and AI judgment begins.";

export const Route = createFileRoute("/writing/")({
  head: () => ({ meta: pageMeta("Writing — Amanda Bast", description) }),
  component: WritingPage,
});

function WritingPage() {
  return (
    <>
      <PageHero eyebrow="Essays" title="Writing" intro="Where rules end and AI judgment begins." />
      <div className="mx-auto grid max-w-6xl gap-10 px-5 py-12 lg:grid-cols-[minmax(0,2fr)_minmax(0,1fr)]">
        <ul className="divide-y-[1.5px] divide-ink border-y-[1.5px] border-ink">
          {essays.map((e) => (
            <li key={e.title} className="py-6">
              <p className="eyebrow text-primary">{e.status}</p>
              <h2 className="mt-2 font-display text-2xl font-bold sm:text-3xl">
                {e.status === "Published" ? (
                  <Link
                    to="/writing/$slug"
                    params={{ slug: e.slug }}
                    className="hover:text-primary hover:underline"
                  >
                    {e.title}
                  </Link>
                ) : (
                  e.title
                )}
              </h2>
              <p className="mt-1 text-muted-foreground">{e.note}</p>
              {e.status === "Published" && (
                <Link
                  to="/writing/$slug"
                  params={{ slug: e.slug }}
                  className="link-ink mt-3 inline-block text-sm font-semibold"
                >
                  Read essay ↗
                </Link>
              )}
            </li>
          ))}
        </ul>
        <div className="frame self-start bg-card p-8 text-center">
          <Engraving
            src={images.moth}
            alt="Engraving of a luna moth"
            paper="card"
            priority
            className="mx-auto aspect-square w-56 max-w-full"
          />
        </div>
      </div>
    </>
  );
}
