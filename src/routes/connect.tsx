import { createFileRoute } from "@tanstack/react-router";

import { PageHero } from "@/components/site/PageHero";
import { site } from "@/lib/content";

const description = "Find Amanda Bast on LinkedIn and GitHub.";

export const Route = createFileRoute("/connect")({
  head: () => ({
    meta: [
      { title: "Connect — Amanda Bast" },
      { name: "description", content: description },
      { property: "og:title", content: "Connect — Amanda Bast" },
      { property: "og:description", content: description },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: ConnectPage,
});

const channels = [
  { label: "LinkedIn", note: "The best place to reach me.", href: site.linkedin },
  { label: "GitHub", note: "What I'm building in the open.", href: site.github },
];

function ConnectPage() {
  return (
    <>
      <PageHero
        eyebrow={site.location}
        title="Connect"
        intro="Building something with AI, or stuck getting it adopted? Say hello."
      />
      <div className="mx-auto grid max-w-3xl gap-6 px-5 py-12 sm:grid-cols-2">
        {channels.map((c) => (
          <a
            key={c.label}
            href={c.href}
            target="_blank"
            rel="noreferrer"
            className="frame group block bg-card p-8 text-center transition-colors hover:bg-accent"
          >
            <span className="font-display text-3xl font-bold group-hover:text-primary">{c.label} ↗</span>
            <span className="mt-2 block text-muted-foreground">{c.note}</span>
          </a>
        ))}
      </div>
    </>
  );
}
