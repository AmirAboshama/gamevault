import { NextResponse } from "next/server";
import { getGameBySlug } from "@/lib/data/games";

export const dynamic = "force-dynamic";

export async function GET(_request: Request, { params }: { params: { slug: string } }) {
  try {
    const game = await getGameBySlug(params.slug);

    if (!game) {
      return NextResponse.json(
        { error: { code: "not_found", message: "No game found with that slug." } },
        { status: 404 }
      );
    }

    return NextResponse.json({ game });
  } catch (err) {
    console.error(`GET /api/games/${params.slug} failed:`, err);
    return NextResponse.json(
      { error: { code: "internal_error", message: "Could not load this game right now." } },
      { status: 500 }
    );
  }
}
