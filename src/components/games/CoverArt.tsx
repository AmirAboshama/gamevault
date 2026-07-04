import { CATEGORY_GRADIENT } from "@/lib/category-style";
import type { Category } from "@/types/game";

interface CoverArtProps {
  title: string;
  category: Category;
  size?: "card" | "hero";
}

export default function CoverArt({ title, category, size = "card" }: CoverArtProps) {
  const height = size === "hero" ? "h-56 sm:h-72" : "h-36";
  const textSize = size === "hero" ? "text-6xl" : "text-4xl";

  return (
    <div
      className={`w-full ${height} rounded-lg bg-gradient-to-br ${CATEGORY_GRADIENT[category]} flex items-center justify-center select-none`}
    >
      <span className={`${textSize} font-semibold text-white/85`}>
        {title.charAt(0).toUpperCase()}
      </span>
    </div>
  );
}
