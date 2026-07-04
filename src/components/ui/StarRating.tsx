"use client";

interface StarRatingProps {
  value: number;
  size?: "sm" | "md" | "lg";
  onChange?: (value: number) => void;
}

// Dual-mode: read-only display (used on cards/detail, supports half-star
// rendering of an average) when no onChange is given, or a clickable 1-5
// input (whole stars only) when one is.
export default function StarRating({ value, size = "sm", onChange }: StarRatingProps) {
  const dimension = size === "sm" ? "text-sm" : size === "md" ? "text-lg" : "text-2xl";

  if (onChange) {
    return (
      <div role="radiogroup" aria-label="Rating" className={`inline-flex items-center gap-1 ${dimension}`}>
        {Array.from({ length: 5 }, (_, i) => {
          const starValue = i + 1;
          const filled = starValue <= value;
          return (
            <button
              key={starValue}
              type="button"
              role="radio"
              aria-checked={value === starValue}
              aria-label={`${starValue} star${starValue > 1 ? "s" : ""}`}
              onClick={() => onChange(starValue)}
              className={`leading-none transition-colors ${
                filled ? "text-ludex-gold" : "text-ludex-border"
              } hover:text-ludex-gold`}
            >
              ★
            </button>
          );
        })}
      </div>
    );
  }

  const rounded = Math.round(value * 2) / 2;

  return (
    <span className={`inline-flex items-center gap-0.5 ${dimension}`} aria-label={`${value.toFixed(1)} out of 5 stars`}>
      {Array.from({ length: 5 }, (_, i) => {
        const starIndex = i + 1;
        const fill =
          rounded >= starIndex ? "full" : rounded + 0.5 === starIndex ? "half" : "empty";

        return (
          <span key={i} className="relative" aria-hidden="true">
            <span className="text-ludex-border">★</span>
            {fill !== "empty" && (
              <span
                className="absolute inset-0 overflow-hidden text-ludex-gold"
                style={{ width: fill === "half" ? "50%" : "100%" }}
              >
                ★
              </span>
            )}
          </span>
        );
      })}
    </span>
  );
}
