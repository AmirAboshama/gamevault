import type { Metadata } from "next";
import GameGrid from "@/components/games/GameGrid";
import { getGames } from "@/lib/data/games";
import { CATEGORIES, CATEGORY_LABELS, type Category } from "@/types/game";

export const dynamic = "force-dynamic";

function resolveCategory(raw: string | string[] | undefined): Category {
  const value = Array.isArray(raw) ? raw[0] : raw;
  return (CATEGORIES as readonly string[]).includes(value ?? "") ? (value as Category) : "mmorpg";
}

export async function generateMetadata({
  searchParams,
}: {
  searchParams: { category?: string };
}): Promise<Metadata> {
  const category = resolveCategory(searchParams.category);
  return { title: `${CATEGORY_LABELS[category]} games` };
}

export default async function HomePage({
  searchParams,
}: {
  searchParams: { category?: string };
}) {
  const category = resolveCategory(searchParams.category);
  const games = await getGames(category);

  return (
    <div className="mx-auto max-w-6xl px-4 py-8 sm:px-6">
      <div className="mb-6">
        <h1 className="text-2xl font-semibold text-white">{CATEGORY_LABELS[category]}</h1>
        <p className="mt-1 text-sm text-ludex-muted">
          {games.length} free-to-play {games.length === 1 ? "title" : "titles"} in this category.
        </p>
      </div>
      <GameGrid games={games} />
    </div>
  );
}
