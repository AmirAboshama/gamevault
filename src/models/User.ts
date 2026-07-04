import { Schema, model, models, type Model, type InferSchemaType } from "mongoose";

// Scaffolded ahead of the auth phase (see project plan). Not wired to any
// route yet — register/login land in Phase 4.
const userSchema = new Schema(
  {
    username: { type: String, required: true, unique: true, trim: true, minlength: 3, maxlength: 20 },
    email: { type: String, required: true, unique: true, lowercase: true, trim: true },
    passwordHash: { type: String, required: true, select: false },
    avatarUrl: { type: String },
  },
  { timestamps: true }
);

export type UserDocument = InferSchemaType<typeof userSchema>;

export const User: Model<UserDocument> = models.User ?? model<UserDocument>("User", userSchema);
