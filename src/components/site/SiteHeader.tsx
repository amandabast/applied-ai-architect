import { Link } from "@tanstack/react-router";

import { navigation } from "@/lib/content";

const active = { className: "text-primary underline underline-offset-8 decoration-2" };

export function SiteHeader() {
  return (
    <header className="bg-paper">
      <div className="mx-auto flex max-w-6xl flex-wrap items-center justify-center gap-x-6 gap-y-2 px-5 py-4 sm:justify-between">
        <Link
          to="/"
          className="font-blackletter text-3xl leading-none"
          aria-label="Amanda Bast, home"
        >
          AB
        </Link>
        <nav aria-label="Main" className="flex flex-wrap justify-center gap-x-5 gap-y-1 sm:gap-x-8">
          {navigation.map(({ to, label }) => (
            <Link
              key={to}
              to={to}
              className="eyebrow py-1 transition-colors hover:text-primary"
              activeProps={active}
            >
              {label}
            </Link>
          ))}
        </nav>
      </div>
    </header>
  );
}
