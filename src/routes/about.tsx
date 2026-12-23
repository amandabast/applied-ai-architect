import { createFileRoute, Link } from "@tanstack/react-router";

import { Engraving } from "@/components/site/Engraving";
import { PageHero } from "@/components/site/PageHero";
import {
  credentials,
  earlier,
  experience,
  highlights,
  howIWork,
  images,
  pillars,
  site,
  skills,
  summary,
} from "@/lib/content";

const description =
  "Amanda Bast's résumé: applied AI architect guiding enterprises from use case discovery to production adoption.";

export const Route = createFileRoute("/about")({
  head: () => ({
    meta: [
      { title: "About — Amanda Bast" },
      { name: "description", content: description },
      { property: "og:title", content: "About — Amanda Bast" },
      { property: "og:description", content: description },
      { property: "og:type", content: "profile" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: AboutPage,
});

function Heading({ children }: { children: string }) {
  return (
    <div className="flex items-center gap-4">
      <h2 className="eyebrow text-base">{children}</h2>
      <span className="h-[1.5px] flex-1 bg-ink" />
    </div>
  );
}

function AboutPage() {
  return (
    <>
      <PageHero
        eyebrow="Résumé"
        title="About"
        intro="From use case discovery to production adoption, with results you can measure."
      />

      <div className="mx-auto max-w-6xl px-5 py-12">
        <div className="grid items-center gap-8 md:grid-cols-[minmax(0,1fr)_minmax(0,2fr)] md:gap-12">
          <div className="frame mx-auto w-full max-w-xs bg-card p-4">
            <Engraving
              src={images.portrait}
              alt="Portrait of Amanda Bast"
              paper="card"
              priority
              className="aspect-[5/6] w-full"
            />
          </div>
          <div>
            <p className="eyebrow text-primary">Applied AI architect · {site.location}</p>
            <p className="mt-3 font-display text-3xl leading-tight font-bold sm:text-4xl">
              {site.intro}
            </p>
            <p className="mt-4 text-lg leading-relaxed">{summary}</p>
            <div className="mt-6 flex flex-wrap gap-3">
              <a
                href={site.resumePdf}
                target="_blank"
                rel="noreferrer"
                className="bg-ink px-5 py-3 text-sm font-semibold text-ink-foreground hover:bg-primary"
              >
                View résumé PDF ↗
              </a>
              <a
                href={site.linkedin}
                target="_blank"
                rel="noreferrer"
                className="border-[1.5px] border-ink px-5 py-3 text-sm font-semibold hover:bg-ink hover:text-ink-foreground"
              >
                LinkedIn ↗
              </a>
            </div>
          </div>
        </div>

        <dl className="mt-10 grid gap-px border-[1.5px] border-ink bg-ink sm:grid-cols-2 lg:grid-cols-4">
          {highlights.map((h) => (
            <div key={h.figure} className="bg-card p-6">
              <dt className="font-display text-5xl font-bold text-primary">{h.figure}</dt>
              <dd className="mt-2 text-sm leading-relaxed">{h.label}</dd>
            </div>
          ))}
        </dl>

        <section className="mt-14">
          <Heading>What I do</Heading>
          <div className="mt-6 grid gap-8 md:grid-cols-3">
            {pillars.map((p) => (
              <div key={p.title}>
                <p className="eyebrow text-primary">{p.kind}</p>
                <h3 className="mt-2 font-display text-2xl font-bold">{p.title}</h3>
                <p className="mt-2 leading-relaxed text-muted-foreground">{p.text}</p>
              </div>
            ))}
          </div>
        </section>

        <div className="mt-14 grid gap-12 lg:grid-cols-[minmax(0,2fr)_minmax(0,1fr)]">
          <section>
            <Heading>Experience</Heading>
            <ol className="mt-6 space-y-10 border-l-[1.5px] border-ink pl-6">
              {experience.map((job) => (
                <li key={job.role + job.company} className="relative">
                  <span
                    className="absolute top-2 -left-[31px] size-3 rotate-45 bg-primary"
                    aria-hidden="true"
                  />
                  <p className="eyebrow text-primary">{job.period}</p>
                  <h3 className="mt-1 font-display text-2xl font-bold">{job.role}</h3>
                  <p className="font-display text-lg italic">{job.company}</p>
                  <ul className="mt-3 list-disc space-y-2 pl-5 leading-relaxed marker:text-primary">
                    {job.points.map((pt) => (
                      <li key={pt}>{pt}</li>
                    ))}
                  </ul>
                </li>
              ))}
              <li className="relative">
                <span
                  className="absolute top-2 -left-[31px] size-3 rotate-45 bg-ink"
                  aria-hidden="true"
                />
                <p className="eyebrow text-primary">Earlier</p>
                <ul className="mt-2 space-y-1">
                  {earlier.map((e) => (
                    <li key={e}>{e}</li>
                  ))}
                </ul>
              </li>
            </ol>
          </section>

          <div className="space-y-12">
            <section>
              <Heading>How I work</Heading>
              <div className="mt-6 space-y-4 leading-relaxed">
                {howIWork.map((para) => (
                  <p key={para}>{para}</p>
                ))}
              </div>
            </section>

            <section>
              <Heading>Skills</Heading>
              <div className="mt-6 space-y-6">
                {skills.map((s) => (
                  <div key={s.group}>
                    <h3 className="font-display text-xl font-bold">{s.group}</h3>
                    <ul className="mt-2 flex flex-wrap gap-2">
                      {s.items.map((item) => (
                        <li
                          key={item}
                          className="border-[1.5px] border-ink bg-card px-2 py-1 text-sm"
                        >
                          {item}
                        </li>
                      ))}
                    </ul>
                  </div>
                ))}
              </div>
            </section>

            <section>
              <Heading>Credentials</Heading>
              <ul className="mt-6 space-y-2">
                {credentials.map((c) => (
                  <li key={c}>{c}</li>
                ))}
              </ul>
            </section>

            <Link
              to="/connect"
              className="block bg-ink px-6 py-4 text-center font-semibold text-ink-foreground hover:bg-primary"
            >
              Get in touch ↗
            </Link>
          </div>
        </div>
      </div>
    </>
  );
}
