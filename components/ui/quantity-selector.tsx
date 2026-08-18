import { cn } from "@/lib/utils";
import { Minus, Plus } from "lucide-react";

export function QuantitySelector({
  value,
  min = 1,
  max = 99,
  onChange,
}: {
  value: number;
  min?: number;
  max?: number;
  onChange: (value: number) => void;
}) {
  return (
    <div className="inline-flex h-11 items-center rounded-full border border-border bg-surface">
      <button
        type="button"
        aria-label="Decrease quantity"
        className="grid h-11 w-11 place-items-center text-foreground disabled:opacity-30"
        disabled={value <= min}
        onClick={() => onChange(Math.max(min, value - 1))}
      >
        <Minus className="h-4 w-4" />
      </button>
      <span className={cn("min-w-8 text-center text-sm font-medium")}>
        {value}
      </span>
      <button
        type="button"
        aria-label="Increase quantity"
        className="grid h-11 w-11 place-items-center text-foreground disabled:opacity-30"
        disabled={value >= max}
        onClick={() => onChange(Math.min(max, value + 1))}
      >
        <Plus className="h-4 w-4" />
      </button>
    </div>
  );
}
