import { Star } from "lucide-react";

/** Gold stars when there are reviews, a grey NEW pill when there are none. */
export default function Stars({
  value, count, size = 16, hideLabel = false,
}: { value: number; count: number; size?: number; hideLabel?: boolean }) {
  if (!count) {
    return (
      <span className="inline-block rounded-full bg-line px-2 py-0.5 text-[10px] font-semibold uppercase tracking-wider text-muted">
        New
      </span>
    );
  }
  return (
    <div className="flex items-center gap-2">
      <div className="flex gap-0.5 text-gold" role="img" aria-label={`${value.toFixed(1)} out of 5 stars`}>
        {[1, 2, 3, 4, 5].map((i) => (
          <Star key={i} size={size} fill={i <= Math.round(value) ? "currentColor" : "none"} aria-hidden="true" />
        ))}
      </div>
      {!hideLabel && <span className="text-xs text-muted">({count})</span>}
    </div>
  );
}