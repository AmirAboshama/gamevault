import { NextRequest, NextResponse } from "next/server";
import { getGames } from "@/lib/data/games";
import { CATEGORIES, type Category } from "@/types/game";

export const dynamic = "force-dynamic";

function isCategory(value: string | null): value is Category {
  return !!value && (CATEGORIES as readonly string[]).includes(value);
}

export async function GET(request: NextRequest) {
  const categoryParam = request.nextUrl.searchParams.get("category");
  let category: Category | undefined;

  if (categoryParam) {
    if (!isCategory(categoryParam)) {
      return NextResponse.json(
        { error: { code: "invalid_category", message: `category must be one of: ${CATEGORIES.join(", ")}` } },
        { status: 400 }
      );
    }
    category = categoryParam;
  }

  try {
    const games = await getGames(category);
    return NextResponse.json({ games });
  } catch (err) {
    console.error("GET /api/games failed:", err);
    return NextResponse.json(
      { error: { code: "internal_error", message: "Could not load games right now." } },
      { status: 500 }
    );
  }
}
