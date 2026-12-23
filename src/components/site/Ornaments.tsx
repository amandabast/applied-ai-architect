import { cn } from "@/lib/utils";

export function Star({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" className={cn("fill-current", className)} aria-hidden="true">
      <path d="M12 0c.8 8 4 11.200 12 12-8 .800-11.200 4-12 12-.800-8-4-11.200-12-12 8-.800 11.200-4 12-12z" />
    </svg>
  );
}

export function Moon({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 120 80" className={cn("fill-current", className)} aria-hidden="true">
      <path d="M68 8a34 34 0 1 0 0 64 46 46 0 0 1 0-64z" />
      <path d="M92 14c.5 5 2.500 7 7.500 7.500-5 .500-7 2.500-7.500 7.500-.500-5-2.500-7-7.500-7.500 5-.500 7-2.500 7.500-7.500z" />
      <path d="M22 20c.300 3.300 1.700 4.700 5 5-3.300.300-4.700 1.700-5 5-.300-3.300-1.700-4.700-5-5 3.300-.300 4.700-1.700 5-5z" />
      <path d="M100 48c.300 2.700 1.300 3.700 4 4-2.700.300-3.700 1.300-4 4-.300-2.700-1.300-3.700-4-4 2.700-.300 3.700-1.300 4-4z" />
      <circle cx="16" cy="50" r="1.5" />
      <circle cx="88" cy="64" r="1.500" />
    </svg>
  );
}

export function Checker({ className }: { className?: string }) {
  return <div className={cn("checker w-full", className)} aria-hidden="true" />;
}
