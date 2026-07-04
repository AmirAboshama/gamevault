import { Schema, model, models, type Model, type InferSchemaType } from "mongoose";
import { CATEGORIES } from "@/types/game";

const gameSchema = new Schema(
  {
    slug: { type: String, required: true, unique: true, lowercase: true, trim: true },
    title: { type: String, required: true, trim: true, maxlength: 120 },
    category: { type: String, required: true, enum: CATEGORIES },
    genre: { type: String, required: true, trim: true },
    platform: { type: String, required: true, trim: true },
    publisher: { type: String, required: true, trim: true },
    releaseYear: { type: Number, required: true },
    shortDescription: { type: String, required: true, maxlength: 200 },
    description: { type: String, required: true, maxlength: 2000 },
    coverImage: { type: String },
    gameUrl: { type: String },
    avgRating: { type: Number, default: 0, min: 0, max: 5 },
    reviewCount: { type: Number, default: 0, min: 0 },
  },
  { timestamps: true }
);

gameSchema.index({ category: 1, createdAt: -1 });

export type GameDocument = InferSchemaType<typeof gameSchema>;

export const Game: Model<GameDocument> = models.Game ?? model<GameDocument>("Game", gameSchema);
