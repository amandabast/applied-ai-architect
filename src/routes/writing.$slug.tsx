import { createFileRoute, Link, notFound } from "@tanstack/react-router";

import { Checker } from "@/components/site/Ornaments";
import { publishedEssays, site, type EssayBlock } from "@/lib/content";

export const Route = createFileRoute("/writing/$slug")({
  loader: ({ params }) => {
    const essay = publishedEssays.find((entry) => entry.slug === params.slug);
    if (!essay) throw notFound();
    return essay;
  },
  head: ({ loaderData }) => {
    const title = loaderData ? `${loaderData.title} — ${site.name}` : `Writing — ${site.name}`;
    const description = loaderData?.subtitle ?? loaderData?.note ?? "Essays by Amanda Bast.";
    return {
      meta: [
        { title },
        { name: "description", content: description },
        { property: "og:title", content: title },
        { property: "og:description", content: description },
        { property: "og:type", content: "article" },
        ...(loaderData ? [] : [{ name: "robots", content: "noindex" }]),
      ],
    };
  },
  component: EssayPage,
  notFoundComponent: () => (
    <div className="mx-auto max-w-2xl px-5 py-24 text-center">
      <h1 className="font-display text-4xl font-bold">Essay not found</h1>
      <Link to="/writing" className="link-ink mt-6 inline-block font-semibold">
        Back to writing
      </Link>
    </div>
  ),
});

function EssayPage() {
  const essay = Route.useLoaderData();

  return (
    <>
      <section className="bg-paper px-5 pt-8 pb-12">
        <div className="mx-auto max-w-3xl">
          <Link to="/writing" className="eyebrow hover:text-primary">
            ← All writing
          </Link>
          <h1 className="mt-4 font-display text-4xl font-bold leading-tight sm:text-6xl">
            {essay.title}
          </h1>
          <p className="mt-4 font-display text-xl italic leading-relaxed">{essay.subtitle}</p>
          <p className="eyebrow mt-6">{site.name}</p>
        </div>
      </section>
      <Checker />
      <article className="mx-auto max-w-3xl space-y-5 px-5 py-12 text-lg leading-relaxed">
        {essay.body?.map((block, i) => (
          <ArticleBlock key={i} block={block} />
        ))}
        <div className="mt-12 border-t-[1.5px] border-ink pt-6">
          <Link to="/writing" className="link-ink text-sm font-semibold">
            ← All writing
          </Link>
        </div>
      </article>
    </>
  );
}

function ArticleBlock({ block }: { block: EssayBlock }) {
  switch (block.kind) {
    case "link":
      return (
        <p>
          <a href={block.href} className="link-ink font-semibold">
            {block.text}
          </a>
        </p>
      );
    case "heading":
      return <h2 className="mt-12 font-display text-3xl font-bold leading-snug">{block.text}</h2>;
    case "paragraph":
      return (
        <p>
          {block.emphasis === "bold" ? (
            <strong>{block.text}</strong>
          ) : (
            block.text.split("*").map((part, i) => (i % 2 === 1 ? <em key={i}>{part}</em> : part))
          )}
        </p>
      );
    case "list":
      return (
        <ul className="list-disc space-y-2 pl-6">
          {block.items.map((item) => (
            <li key={item}>{item}</li>
          ))}
        </ul>
      );
    case "steps":
      return (
        <ol className="list-decimal space-y-2 pl-6">
          {block.items.map((item) => (
            <li key={item.label}>
              <strong>{item.label}:</strong> {item.text}
            </li>
          ))}
        </ol>
      );
    case "table":
      return (
        <div className="overflow-x-auto">
          <table className="w-full border-collapse border border-ink text-left text-base">
            <thead className="bg-paper">
              <tr>
                {block.headers.map((header) => (
                  <th key={header} scope="col" className="border border-ink p-3">
                    {header}
                  </th>
                ))}
              </tr>
            </thead>
            <tbody>
              {block.rows.map(([component, responsibility]) => (
                <tr key={component}>
                  <th scope="row" className="w-2/5 border border-ink p-3 align-top font-semibold">
                    {component}
                  </th>
                  <td className="border border-ink p-3 align-top">{responsibility}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      );
  }
}
