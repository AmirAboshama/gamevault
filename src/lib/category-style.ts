import type { Category } from "@/types/game";

// Presentation-only mapping — gives each category a distinct identity since
// games have no real cover art (data lives entirely in our own MongoDB, no
// external image hotlinking).
export const CATEGORY_GRADIENT: Record<Category, string> = {
  mmorpg: "from-indigo-500 to-blue-800",
  shooter: "from-rose-600 to-red-900",
  sailing: "from-cyan-500 to-blue-900",
  permadeath: "from-zinc-600 to-neutral-950",
  superhero: "from-amber-400 to-orange-700",
  pixel: "from-emerald-500 to-teal-800",
};
