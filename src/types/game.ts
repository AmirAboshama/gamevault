export const CATEGORIES = [
  "mmorpg",
  "shooter",
  "sailing",
  "permadeath",
  "superhero",
  "pixel",
] as const;

export type Category = (typeof CATEGORIES)[number];

export const CATEGORY_LABELS: Record<Category, string> = {
  mmorpg: "MMORPG",
  shooter: "Shooter",
  sailing: "Sailing",
  permadeath: "Permadeath",
  superhero: "Superhero",
  pixel: "Pixel",
};

export interface GameSummary {
  id: string;
  slug: string;
  title: string;
  category: Category;
  genre: string;
  platform: string;
  shortDescription: string;
  avgRating: number;
  reviewCount: number;
  coverImage?: string;
}

export interface GameDetail extends GameSummary {
  publisher: string;
  description: string;
  releaseYear: number;
  gameUrl?: string;
}
