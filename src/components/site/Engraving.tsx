import { cn } from "@/lib/utils";

type Props = {
  src: string;
  alt: string;
  className?: string;
  /** Which paper colour the white of the print takes. */
  paper?: "background" | "card";
  /** True for the first image a visitor sees. */
  priority?: boolean;
};

/** Prints a black-and-white engraving in the brand ink colour on the page's paper. */
export function Engraving({ src, alt, className, paper = "background", priority = false }: Props) {
  return (
    <div className={cn("relative isolate overflow-hidden bg-primary", className)}>
      <img
        src={src}
        alt={alt}
        loading={priority ? "eager" : "lazy"}
        fetchPriority={priority ? "high" : "auto"}
        className="h-full w-full object-cover mix-blend-screen"
      />
      <div
        aria-hidden="true"
        className={cn(
          "absolute inset-0 mix-blend-multiply",
          paper === "card" ? "bg-card" : "bg-background",
        )}
      />
    </div>
  );
}
