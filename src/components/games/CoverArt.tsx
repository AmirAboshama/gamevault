import Image from "next/image";
import { CATEGORY_GRADIENT } from "@/lib/category-style";
import type { Category } from "@/types/game";

interface CoverArtProps {
  title: string;
  category: Category;
  size?: "card" | "hero";
  src?: string;
}

export default function CoverArt({ title, category, size = "card", src }: CoverArtProps) {
  const height = size === "hero" ? "h-56 sm:h-72" : "h-36";

  if (src) {
    return (
      <div className={`relative w-full ${height} overflow-hidden rounded-lg bg-ludex-surface-alt`}>
        <Image
          src={src}
          alt={title}
          fill
          sizes={
            size === "hero"
              ? "(min-width: 640px) 280px, 100vw"
              : "(min-width: 1024px) 25vw, (min-width: 640px) 50vw, 100vw"
          }
          className="object-cover"
        />
      </div>
    );
  }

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
