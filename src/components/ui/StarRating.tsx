interface StarRatingProps {
  value: number;
  size?: "sm" | "md";
}

export default function StarRating({ value, size = "sm" }: StarRatingProps) {
  const rounded = Math.round(value * 2) / 2;
  const dimension = size === "sm" ? "text-sm" : "text-lg";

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
