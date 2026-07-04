import { connectToDatabase } from "@/lib/db";
import { Game } from "@/models/Game";
import type { Category, GameDetail, GameSummary } from "@/types/game";

const SUMMARY_PROJECTION =
  "slug title category genre platform shortDescription avgRating reviewCount coverImage";

export async function getGames(category?: Category): Promise<GameSummary[]> {
  await connectToDatabase();

  const query = category ? { category } : {};
  const docs = await Game.find(query, SUMMARY_PROJECTION)
    .sort({ createdAt: -1 })
    .lean();

  return docs.map((doc) => ({
    id: doc._id.toString(),
    slug: doc.slug,
    title: doc.title,
    category: doc.category as Category,
    genre: doc.genre,
    platform: doc.platform,
    shortDescription: doc.shortDescription,
    avgRating: doc.avgRating,
    reviewCount: doc.reviewCount,
    coverImage: doc.coverImage ?? undefined,
  }));
}

export async function getGameBySlug(slug: string): Promise<GameDetail | null> {
  await connectToDatabase();

  const doc = await Game.findOne({ slug }).lean();
  if (!doc) return null;

  return {
    id: doc._id.toString(),
    slug: doc.slug,
    title: doc.title,
    category: doc.category as Category,
    genre: doc.genre,
    platform: doc.platform,
    shortDescription: doc.shortDescription,
    avgRating: doc.avgRating,
    reviewCount: doc.reviewCount,
    coverImage: doc.coverImage ?? undefined,
    publisher: doc.publisher,
    description: doc.description,
    releaseYear: doc.releaseYear,
    gameUrl: doc.gameUrl ?? undefined,
  };
}
