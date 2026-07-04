import { z } from "zod";

export const createReviewSchema = z.object({
  gameId: z.string().min(1, "gameId is required."),
  rating: z.number().int("Rating must be a whole number.").min(1, "Rating must be at least 1.").max(5, "Rating can't be more than 5."),
  title: z.string().trim().min(1, "Title is required.").max(80, "Title is too long."),
  body: z.string().trim().min(1, "Review can't be empty.").max(2000, "Review is too long."),
});

// gameId can't be changed on an existing review — only the content can.
export const updateReviewSchema = createReviewSchema.omit({ gameId: true });

export type CreateReviewInput = z.infer<typeof createReviewSchema>;
export type UpdateReviewInput = z.infer<typeof updateReviewSchema>;
