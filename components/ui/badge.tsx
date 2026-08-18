import { cn } from "@/lib/utils";

export function Badge({
  children,
  className,
  tone = "default",
}: {
  children: React.ReactNode;
  className?: string;
  tone?: "default" | "sale" | "muted";
}) {
  return (
    <span
      className={cn(
        "inline-flex items-center rounded-full px-2.5 py-0.5 text-[11px] font-semibold uppercase tracking-wider",
        tone === "sale" && "bg-accent text-accent-foreground",
        tone === "muted" && "bg-foreground/5 text-muted",
        tone === "default" && "bg-primary text-primary-foreground",
        className,
      )}
    >
      {children}
    </span>
  );
}
