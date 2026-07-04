import GameCard from "@/components/games/GameCard";
import type { GameSummary } from "@/types/game";

export default function GameGrid({ games }: { games: GameSummary[] }) {
  if (games.length === 0) {
    return (
      <div className="rounded-xl border border-dashed border-ludex-border py-16 text-center text-ludex-muted">
        No games in this category yet.
      </div>
    );
  }

  return (
    <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
      {games.map((game) => (
        <GameCard key={game.id} game={game} />
      ))}
    </div>
  );
}
