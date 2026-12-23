import { Link } from "@tanstack/react-router";

const linkClass = "eyebrow py-1 transition-colors hover:text-primary";
const active = { className: "text-primary underline underline-offset-8 decoration-2" };

export function SiteHeader() {
  return (
    <header className="bg-paper">
      <div className="mx-auto flex max-w-6xl flex-wrap items-center justify-center gap-x-6 gap-y-2 px-5 py-4 sm:justify-between">
        <Link to="/" className="font-blackletter text-3xl leading-none" aria-label="Amanda Bast, home">
          AB
        </Link>
        <nav aria-label="Main" className="flex flex-wrap justify-center gap-x-5 gap-y-1 sm:gap-x-8">
          <Link to="/work" className={linkClass} activeProps={active}>
            Work
          </Link>
          <Link to="/lab" className={linkClass} activeProps={active}>
            AI Lab
          </Link>
          <Link to="/writing" className={linkClass} activeProps={active}>
            Writing
          </Link>
          <Link to="/about" className={linkClass} activeProps={active}>
            About
          </Link>
          <Link to="/connect" className={linkClass} activeProps={active}>
            Connect ↗
          </Link>
        </nav>
      </div>
    </header>
  );
}
