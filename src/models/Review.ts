import { Schema, model, models, type Model, type InferSchemaType } from "mongoose";

// Scaffolded ahead of the reviews phase (see project plan). Not wired to any
// route yet — review CRUD lands in Phase 5.
const reviewSchema = new Schema(
  {
    gameId: { type: Schema.Types.ObjectId, ref: "Game", required: true },
    userId: { type: Schema.Types.ObjectId, ref: "User", required: true },
    rating: { type: Number, required: true, min: 1, max: 5 },
    title: { type: String, required: true, trim: true, maxlength: 80 },
    body: { type: String, required: true, maxlength: 2000 },
  },
  { timestamps: true }
);

// One review per user per game — re-posting is an edit, not a duplicate.
reviewSchema.index({ gameId: 1, userId: 1 }, { unique: true });

export type ReviewDocument = InferSchemaType<typeof reviewSchema>;

export const Review: Model<ReviewDocument> =
  models.Review ?? model<ReviewDocument>("Review", reviewSchema);
