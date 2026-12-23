import { Link } from "@tanstack/react-router";

import { site } from "@/lib/content";

export function SiteFooter() {
  return (
    <footer className="bg-ink text-ink-foreground">
      <div className="mx-auto flex max-w-6xl flex-wrap items-center justify-between gap-4 px-5 py-5">
        <Link to="/" className="font-blackletter text-2xl leading-none">
          {site.name}
        </Link>
        <div className="flex gap-6 text-sm">
          <a href={site.github} target="_blank" rel="noreferrer" className="hover:underline">
            GitHub ↗
          </a>
          <a href={site.linkedin} target="_blank" rel="noreferrer" className="hover:underline">
            LinkedIn ↗
          </a>
        </div>
      </div>
    </footer>
  );
}
