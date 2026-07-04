import path from "node:path";
import dotenv from "dotenv";
import mongoose from "mongoose";
import { Game } from "@/models/Game";
import { Review } from "@/models/Review";
import { CATEGORIES, type Category } from "@/types/game";

dotenv.config({ path: path.resolve(process.cwd(), ".env.local") });

// Same API the legacy static site used (see legacy/j.s/index.js) — a free
// RapidAPI key for the "Free-to-Play Games Database" is required.
const RAPIDAPI_HOST = "free-to-play-games-database.p.rapidapi.com";
const MAX_PER_CATEGORY = 12;

interface ApiGame {
  id: number;
  title: string;
  thumbnail: string;
  short_description: string;
  game_url: string;
  genre: string;
  platform: string;
  publisher: string;
  developer: string;
  release_date: string;
}

function slugify(text: string): string {
  return text
    .toLowerCase()
    .trim()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/(^-|-$)/g, "");
}

async function fetchCategory(category: Category, apiKey: string): Promise<ApiGame[]> {
  const res = await fetch(`https://${RAPIDAPI_HOST}/api/games?category=${category}`, {
    headers: {
      "x-rapidapi-key": apiKey,
      "x-rapidapi-host": RAPIDAPI_HOST,
    },
  });

  if (!res.ok) {
    throw new Error(`RapidAPI request failed: ${res.status} ${res.statusText}`);
  }

  const data: unknown = await res.json();
  if (!Array.isArray(data)) {
    throw new Error("Unexpected response shape (expected an array).");
  }

  return data as ApiGame[];
}

async function seed() {
  const uri = process.env.MONGODB_URI;
  const apiKey = process.env.RAPIDAPI_KEY;

  if (!uri) {
    throw new Error("MONGODB_URI is not set. Copy .env.local.example to .env.local first.");
  }
  if (!apiKey) {
    throw new Error(
      "RAPIDAPI_KEY is not set. Get a free key for the Free-to-Play Games Database API on RapidAPI and add it to .env.local."
    );
  }

  await mongoose.connect(uri);
  console.log("Connected. Clearing existing games and reviews...");
  await Review.deleteMany({});
  await Game.deleteMany({});

  let totalSeeded = 0;

  for (const category of CATEGORIES) {
    console.log(`Fetching "${category}" games...`);

    let apiGames: ApiGame[];
    try {
      apiGames = await fetchCategory(category, apiKey);
    } catch (err) {
      console.warn(`  Skipping "${category}": ${(err as Error).message}`);
      continue;
    }

    const selected = apiGames.slice(0, MAX_PER_CATEGORY);

    for (const apiGame of selected) {
      const releaseYear =
        Number.parseInt(apiGame.release_date?.slice(0, 4), 10) || new Date().getFullYear();
      const description = (apiGame.short_description ?? "No description available.").slice(0, 2000);
      const slug = `${slugify(apiGame.title)}-${apiGame.id}`;

      await Game.findOneAndUpdate(
        { slug },
        {
          $set: {
            slug,
            title: apiGame.title,
            category,
            genre: apiGame.genre || "Unknown",
            platform: apiGame.platform || "PC",
            publisher: apiGame.publisher || apiGame.developer || "Unknown",
            releaseYear,
            shortDescription: description.slice(0, 200),
            description,
            coverImage: apiGame.thumbnail,
            gameUrl: apiGame.game_url,
          },
        },
        { upsert: true, new: true, setDefaultsOnInsert: true }
      );
      totalSeeded += 1;
    }

    console.log(`  Seeded ${selected.length} "${category}" games.`);
  }

  console.log(`Done. Seeded ${totalSeeded} games total.`);
  await mongoose.disconnect();
}

seed().catch((err) => {
  console.error(err);
  process.exit(1);
});
