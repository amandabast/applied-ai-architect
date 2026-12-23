import { createFileRoute, Link, notFound, type ErrorComponentProps } from "@tanstack/react-router";

import { Engraving } from "@/components/site/Engraving";
import { Checker } from "@/components/site/Ornaments";
import { caseStudies } from "@/lib/content";

export const Route = createFileRoute("/work/$slug")({
  loader: ({ params }) => {
    const project = caseStudies.find((p) => p.slug === params.slug);
    if (!project) throw notFound();
    return { title: project.title, summary: project.summary, slug: project.slug };
  },
  head: ({ loaderData }) => {
    const title = loaderData ? `${loaderData.title} — Amanda Bast` : "Case study — Amanda Bast";
    const description = loaderData?.summary ?? "A case study by Amanda Bast.";
    return {
      meta: [
        { title },
        { name: "description", content: description },
        { property: "og:title", content: title },
        { property: "og:description", content: description },
        { property: "og:type", content: "article" },
        { name: "twitter:card", content: "summary_large_image" },
        ...(loaderData ? [] : [{ name: "robots", content: "noindex" }]),
      ],
    };
  },
  component: CaseStudy,
  notFoundComponent: Missing,
  errorComponent: Failed,
});

function Missing() {
  return (
    <div className="mx-auto max-w-2xl px-5 py-24 text-center">
      <h1 className="font-display text-4xl font-bold">Case study not found</h1>
      <Link to="/work" className="link-ink mt-6 inline-block font-semibold">
        Back to all work
      </Link>
    </div>
  );
}

function Failed({ error }: ErrorComponentProps) {
  console.error(error);
  return (
    <div className="mx-auto max-w-2xl px-5 py-24 text-center">
      <h1 className="font-display text-4xl font-bold">This page didn't load</h1>
      <Link to="/work" className="link-ink mt-6 inline-block font-semibold">
        Back to all work
      </Link>
    </div>
  );
}

function CaseStudy() {
  const { slug } = Route.useLoaderData();
  const project = caseStudies.find((p) => p.slug === slug);
  if (!project) return <Missing />;

  return (
    <>
      <section className="bg-paper px-5 pt-8 pb-12">
        <div className="mx-auto max-w-4xl">
          <Link to="/work" className="eyebrow hover:text-primary">
            ← All work
          </Link>
          <h1 className="mt-4 font-display text-4xl font-bold sm:text-6xl">{project.title}</h1>
          <p className="mt-3 font-display text-xl italic">{project.summary}</p>
        </div>
      </section>
      <Checker />

      <article className="mx-auto max-w-4xl px-5 py-12">
        <Engraving
          src={project.image}
          alt={project.imageAlt}
          priority
          className="aspect-[16/9] w-full border-[1.5px] border-ink"
        />

        <dl className="mt-8 grid gap-6 border-y-[1.5px] border-ink py-6 sm:grid-cols-2">
          <div>
            <dt className="eyebrow text-primary">My role</dt>
            <dd className="mt-1">{project.role}</dd>
          </div>
          <div>
            <dt className="eyebrow text-primary">Built with</dt>
            <dd className="mt-1">{project.stack.join(" · ")}</dd>
          </div>
        </dl>

        <h2 className="mt-10 font-display text-3xl font-bold">The problem</h2>
        <p className="mt-3 text-lg leading-relaxed">{project.problem}</p>

        <h2 className="mt-10 font-display text-3xl font-bold">The approach</h2>
        <ol className="mt-4 space-y-4">
          {project.approach.map((step, i) => (
            <li key={step} className="grid grid-cols-[auto_minmax(0,1fr)] gap-4">
              <span className="font-display text-3xl font-bold text-primary">{i + 1}</span>
              <p className="pt-1 text-lg leading-relaxed">{step}</p>
            </li>
          ))}
        </ol>

        <h2 className="mt-10 font-display text-3xl font-bold">The outcome</h2>
        <p className="frame mt-4 bg-card p-8 font-display text-xl italic">{project.outcome}</p>

        {project.link ? (
          <a
            href={project.link}
            target="_blank"
            rel="noreferrer"
            className="link-ink mt-8 inline-block font-semibold"
          >
            {project.linkLabel ?? "See it"} ↗
          </a>
        ) : null}
      </article>
    </>
  );
}
