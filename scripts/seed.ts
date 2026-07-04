import path from "node:path";
import dotenv from "dotenv";
import mongoose from "mongoose";
import { Game } from "@/models/Game";
import type { Category } from "@/types/game";

dotenv.config({ path: path.resolve(process.cwd(), ".env.local") });

interface SeedGame {
  slug: string;
  title: string;
  category: Category;
  genre: string;
  platform: string;
  publisher: string;
  releaseYear: number;
  shortDescription: string;
  description: string;
}

const games: SeedGame[] = [
  // ---- MMORPG ----
  {
    slug: "emberreach-online",
    title: "Emberreach Online",
    category: "mmorpg",
    genre: "Fantasy MMORPG",
    platform: "PC",
    publisher: "Northfall Studios",
    releaseYear: 2019,
    shortDescription: "A sprawling free-to-play fantasy world built around guild warfare and territory control.",
    description:
      "Emberreach Online drops players into the fractured continent of Vael, where rival guilds battle for control of resource-rich territories. Character progression is tied to a flexible class system that lets you respec on the fly, and the endgame revolves around weekly siege events where guilds can capture and hold entire regions.",
  },
  {
    slug: "skyshard-legends",
    title: "Skyshard Legends",
    category: "mmorpg",
    genre: "Sky-Fantasy MMORPG",
    platform: "PC, Mac",
    publisher: "Aurora Interactive",
    releaseYear: 2021,
    shortDescription: "Explore floating islands on airship-mounts in this cooperative-first MMORPG.",
    description:
      "Skyshard Legends sets its world across a chain of floating islands connected by player-crewed airships. Combat leans cooperative, with most late-game content designed around 4-person airship crews rather than solo grinding, and a dynamic weather system changes which islands are even reachable on a given day.",
  },
  {
    slug: "ironclad-realms",
    title: "Ironclad Realms",
    category: "mmorpg",
    genre: "Steampunk MMORPG",
    platform: "PC",
    publisher: "Cobalt Forge",
    releaseYear: 2017,
    shortDescription: "A veteran steampunk MMORPG known for its deep crafting and player-run economy.",
    description:
      "Now in its sixth year, Ironclad Realms is best known for a crafting system deep enough to support a genuine player-run economy — most high-tier gear is player-made, not looted. The world runs on a coal-and-clockwork aesthetic, and faction reputation gates access to entire crafting trees.",
  },
  {
    slug: "wraithbound",
    title: "Wraithbound",
    category: "mmorpg",
    genre: "Dark Fantasy MMORPG",
    platform: "PC",
    publisher: "Duskveil Games",
    releaseYear: 2022,
    shortDescription: "A grim, low-fantasy MMORPG where death has permanent world consequences.",
    description:
      "Wraithbound is a slower, grimmer take on the genre: dying doesn't just cost you experience, it can permanently alter the state of the zone you died in, spawning corrupted variants of enemies tied to your character. It rewards cautious play over grinding speed.",
  },

  // ---- Shooter ----
  {
    slug: "crimson-vector",
    title: "Crimson Vector",
    category: "shooter",
    genre: "Tactical Shooter",
    platform: "PC, PS5",
    publisher: "Redline Studios",
    releaseYear: 2023,
    shortDescription: "A fast, round-based tactical shooter with destructible cover and a strict economy system.",
    description:
      "Crimson Vector is a 5v5 round-based tactical shooter where nearly every piece of cover is destructible, forcing teams to rethink their approach mid-round. A Counter-Strike-style buy economy sits underneath a roster of agents with limited special abilities.",
  },
  {
    slug: "fault-line-squad",
    title: "Fault Line Squad",
    category: "shooter",
    genre: "Squad Shooter",
    platform: "PC, Xbox",
    publisher: "Tremor Games",
    releaseYear: 2020,
    shortDescription: "Class-based squad shooter with large-scale objective maps and vehicle combat.",
    description:
      "Fault Line Squad scales up to 32-player objective battles across large maps with light vehicle combat. Four classes (Assault, Support, Recon, Engineer) each unlock deep loadout customization as you level them individually rather than a single account-wide rank.",
  },
  {
    slug: "nightfall-protocol",
    title: "Nightfall Protocol",
    category: "shooter",
    genre: "Extraction Shooter",
    platform: "PC",
    publisher: "Blackout Interactive",
    releaseYear: 2018,
    shortDescription: "High-stakes extraction shooter where your gear is on the line every raid.",
    description:
      "In Nightfall Protocol, every raid is played with your actual inventory — die, and another player can loot what you brought in. It's unforgiving by design, and most of the community discussion revolves around gear risk-management rather than pure gunskill.",
  },
  {
    slug: "overdrive-arena",
    title: "Overdrive Arena",
    category: "shooter",
    genre: "Arena Shooter",
    platform: "PC, PS5, Xbox",
    publisher: "Kinetic Void",
    releaseYear: 2024,
    shortDescription: "Momentum-based arena shooter with wall-running and no fall damage.",
    description:
      "Overdrive Arena revives the classic arena shooter with a movement-first philosophy: wall-running, no fall damage, and weapon pickups that reward map control over camping. Matches are short and centered on skill expression rather than progression grind.",
  },

  // ---- Sailing ----
  {
    slug: "tideborn",
    title: "Tideborn",
    category: "sailing",
    genre: "Open-Sea Survival",
    platform: "PC",
    publisher: "Salt & Stone Games",
    releaseYear: 2021,
    shortDescription: "Crew a ship, chart unknown waters, and survive storms in this cooperative sailing game.",
    description:
      "Tideborn puts small crews in charge of a single ship, splitting duties between navigation, cannon crew, and repairs during storms. There's no fast travel — every voyage is played out in real time, and losing a ship to a storm is permanent.",
  },
  {
    slug: "windward-fleet",
    title: "Windward Fleet",
    category: "sailing",
    genre: "Naval Trading",
    platform: "PC, Mac",
    publisher: "Horizon Line Studio",
    releaseYear: 2019,
    shortDescription: "Build a trading fleet and out-maneuver rival merchants across a living economy.",
    description:
      "Windward Fleet is built around a server-wide trading economy — prices shift based on what every player is buying and selling, and expanding from a single sloop to a full trading fleet is the game's central progression loop.",
  },
  {
    slug: "krakens-wake",
    title: "Kraken's Wake",
    category: "sailing",
    genre: "Naval Combat",
    platform: "PC",
    publisher: "Deepwater Collective",
    releaseYear: 2022,
    shortDescription: "PvP naval combat with sea monsters that can turn a losing battle around.",
    description:
      "Kraken's Wake layers ship-to-ship PvP on top of roaming sea monster encounters that can interrupt a fight at any moment. Ship customization focuses on trade-offs between speed, armor, and cannon broadsides rather than a single best build.",
  },
  {
    slug: "merchant-tides",
    title: "Merchant Tides",
    category: "sailing",
    genre: "Trade Sim",
    platform: "PC",
    publisher: "Anchorpoint Games",
    releaseYear: 2020,
    shortDescription: "A relaxed trade-route sim for players who want sailing without combat pressure.",
    description:
      "Merchant Tides is the low-stress entry in the genre — combat is optional and easily avoided, and most play revolves around optimizing trade routes, warehouse space, and seasonal demand across a handful of ports.",
  },

  // ---- Permadeath ----
  {
    slug: "one-life-left",
    title: "One Life Left",
    category: "permadeath",
    genre: "Roguelite",
    platform: "PC",
    publisher: "Grim Ledger Studios",
    releaseYear: 2020,
    shortDescription: "A single-character roguelite where every death deletes your save file.",
    description:
      "One Life Left is exactly as blunt as it sounds: one character, one save, no restarts on death — the file is gone. Runs are short by design (20-40 minutes), which keeps the stakes high without demanding a huge time investment per attempt.",
  },
  {
    slug: "ashfall-descent",
    title: "Ashfall Descent",
    category: "permadeath",
    genre: "Dungeon Crawler",
    platform: "PC",
    publisher: "Cinderpath Games",
    releaseYear: 2022,
    shortDescription: "Descend a collapsing dungeon that only gets more dangerous, never resets.",
    description:
      "Ashfall Descent's dungeon doesn't reset between runs — it collapses further with each attempt, permanently sealing off shallower floors. Later runs start deeper and harder, which changes the meta over a season rather than per-run.",
  },
  {
    slug: "last-candle",
    title: "Last Candle",
    category: "permadeath",
    genre: "Survival Horror",
    platform: "PC, Switch",
    publisher: "Hollow Wick Interactive",
    releaseYear: 2019,
    shortDescription: "A single candle is your only light and your only save point.",
    description:
      "Last Candle ties its save system directly to a single candle your character carries — relighting it at a safe point is the only way to save, and running out of wax mid-dungeon means permanent death with no checkpoint to fall back on.",
  },
  {
    slug: "the-reapers-toll",
    title: "The Reaper's Toll",
    category: "permadeath",
    genre: "Action RPG",
    platform: "PC",
    publisher: "Scythebound Studios",
    releaseYear: 2023,
    shortDescription: "Every death adds a stronger echo of your past character to the world.",
    description:
      "In The Reaper's Toll, dying spawns a hostile echo of your character — equipped exactly as you were — somewhere in the world for future runs to encounter. Over time the world fills with the ghosts of your own mistakes.",
  },

  // ---- Superhero ----
  {
    slug: "vigil-city",
    title: "Vigil City",
    category: "superhero",
    genre: "Open-World Superhero",
    platform: "PC, PS5",
    publisher: "Capewalk Studios",
    releaseYear: 2021,
    shortDescription: "Build your own hero identity and patrol a living, crime-simulated city.",
    description:
      "Vigil City lets players fully customize a hero's powerset from a mix-and-match ability pool instead of picking a fixed archetype. The city runs a background crime simulation, so patrol routes and hotspots actually shift based on where players have (or haven't) been active.",
  },
  {
    slug: "aegis-protocol",
    title: "Aegis Protocol",
    category: "superhero",
    genre: "Team-Based Superhero Shooter",
    platform: "PC, Xbox",
    publisher: "Ironvow Games",
    releaseYear: 2020,
    shortDescription: "Team-based hero shooter where power combos matter more than individual skill.",
    description:
      "Aegis Protocol's roster is built around deliberate power synergies — most heroes are individually weak but become strong in specific two- or three-hero combinations, pushing team comp decisions above solo performance.",
  },
  {
    slug: "nightwatch-chronicles",
    title: "Nightwatch Chronicles",
    category: "superhero",
    genre: "Narrative Superhero RPG",
    platform: "PC",
    publisher: "Skyline Forge",
    releaseYear: 2018,
    shortDescription: "A choice-driven superhero RPG where your civilian life has real consequences.",
    description:
      "Nightwatch Chronicles splits play between hero missions and a civilian identity that has its own relationships and job to maintain — neglect the civilian side too long and it starts affecting your hero performance through fatigue and lost contacts.",
  },
  {
    slug: "solstice-guardian",
    title: "Solstice Guardian",
    category: "superhero",
    genre: "Cooperative Superhero Raid",
    platform: "PC, Mac",
    publisher: "Radiant Path Studio",
    releaseYear: 2023,
    shortDescription: "Four-player co-op raids against city-scale kaiju-sized threats.",
    description:
      "Solstice Guardian is built entirely around 4-player raids against building-sized threats, with a scripted encounter design closer to an MMO raid boss than typical open-world hero content.",
  },

  // ---- Pixel ----
  {
    slug: "petal-and-pixel-farm",
    title: "Petal & Pixel Farm",
    category: "pixel",
    genre: "Pixel Farming Sim",
    platform: "PC, Switch",
    publisher: "Tiny Hearth Games",
    releaseYear: 2022,
    shortDescription: "A cozy pixel-art farming sim with a small but well-loved town to grow alongside.",
    description:
      "Petal & Pixel Farm keeps its scope deliberately small — one town, a dozen villagers — in favor of depth in each relationship and a crafting system that rewards experimenting over following a recipe list.",
  },
  {
    slug: "dungeon-bytes",
    title: "Dungeon Bytes",
    category: "pixel",
    genre: "Pixel Roguelike",
    platform: "PC",
    publisher: "8-Bit Anvil",
    releaseYear: 2019,
    shortDescription: "A tight, deterministic pixel roguelike built for speedrunners.",
    description:
      "Dungeon Bytes uses a seeded, deterministic dungeon generator, making it a favorite in the speedrunning community since every seed can be practiced and compared like a fixed course rather than pure randomness.",
  },
  {
    slug: "lanternfall",
    title: "Lanternfall",
    category: "pixel",
    genre: "Pixel Metroidvania",
    platform: "PC, Switch",
    publisher: "Glowmoss Studio",
    releaseYear: 2021,
    shortDescription: "A moody pixel metroidvania where your lantern's light is your only map.",
    description:
      "Lanternfall has no traditional map screen — the only way to know where you've been is the trail of lit lanterns you've placed, which slowly go dark again if you don't revisit them. It rewards route memory over map-reading.",
  },
  {
    slug: "rust-and-ruin",
    title: "Rust & Ruin",
    category: "pixel",
    genre: "Pixel Survival",
    platform: "PC",
    publisher: "Static Age Interactive",
    releaseYear: 2020,
    shortDescription: "Post-industrial pixel survival where scavenged parts decay in real time.",
    description:
      "Rust & Ruin's twist on the survival genre is decay: scavenged parts and built structures rust in real time, and a chunk of play is dedicated to maintenance runs rather than pure expansion.",
  },
];

async function seed() {
  const uri = process.env.MONGODB_URI;
  if (!uri) {
    throw new Error("MONGODB_URI is not set. Copy .env.local.example to .env.local first.");
  }

  await mongoose.connect(uri);
  console.log(`Connected. Seeding ${games.length} games...`);

  for (const game of games) {
    await Game.findOneAndUpdate(
      { slug: game.slug },
      { $set: game },
      { upsert: true, new: true, setDefaultsOnInsert: true }
    );
  }

  console.log("Done.");
  await mongoose.disconnect();
}

seed().catch((err) => {
  console.error(err);
  process.exit(1);
});
