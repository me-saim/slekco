import { cn } from "@/lib/utils";

const tones: Record<string, string> = {
  PENDING: "bg-gold/20 text-foreground",
  CONFIRMED: "bg-primary/10 text-primary",
  SHIPPED: "bg-primary/10 text-primary",
  DELIVERED: "bg-primary text-primary-foreground",
  CANCELLED: "bg-foreground/10 text-muted",
  NEW: "bg-accent/15 text-accent",
  CONTACTED: "bg-gold/20 text-foreground",
  QUALIFIED: "bg-primary/10 text-primary",
  WON: "bg-primary text-primary-foreground",
  LOST: "bg-foreground/10 text-muted",
};

export function StatusPill({ value }: { value: string }) {
  return (
    <span
      className={cn(
        "inline-flex rounded-full px-2.5 py-0.5 text-[11px] font-semibold uppercase tracking-wide",
        tones[value] ?? "bg-foreground/5 text-muted",
      )}
    >
      {value.replaceAll("_", " ").toLowerCase()}
    </span>
  );
}
