import { Checker, Star } from "./Ornaments";

export function PageHero({
  eyebrow,
  title,
  intro,
}: {
  eyebrow: string;
  title: string;
  intro: string;
}) {
  return (
    <>
      <section className="bg-paper px-5 pt-10 pb-12 text-center">
        <p className="eyebrow flex items-center justify-center gap-3 text-primary">
          <Star className="size-3" />
          {eyebrow}
          <Star className="size-3" />
        </p>
        <h1 className="mt-3 font-blackletter text-6xl leading-none sm:text-8xl">{title}</h1>
        <p className="mx-auto mt-5 max-w-xl font-display text-lg italic sm:text-xl">{intro}</p>
      </section>
      <Checker />
    </>
  );
}
