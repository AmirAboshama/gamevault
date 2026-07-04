import { beforeEach, describe, expect, it, vi } from "vitest";
import { deleteOwnReview, updateOwnReview } from "@/lib/data/reviews";
import { Game } from "@/models/Game";
import { Review } from "@/models/Review";

vi.mock("@/lib/db", () => ({ connectToDatabase: vi.fn().mockResolvedValue(undefined) }));
vi.mock("@/models/Review", () => ({
  Review: { findById: vi.fn(), aggregate: vi.fn() },
}));
vi.mock("@/models/Game", () => ({
  Game: { findByIdAndUpdate: vi.fn() },
}));

const REVIEW_ID = "507f1f77bcf86cd799439011";
const GAME_ID = "507f1f77bcf86cd799439012";
const OWNER_ID = "507f1f77bcf86cd799439013";
const OTHER_USER_ID = "507f1f77bcf86cd799439014";

function makeReviewDoc(overrides: Record<string, unknown> = {}) {
  return {
    _id: REVIEW_ID,
    gameId: GAME_ID,
    userId: OWNER_ID,
    rating: 3,
    title: "Old title",
    body: "Old body",
    save: vi.fn().mockResolvedValue(undefined),
    deleteOne: vi.fn().mockResolvedValue(undefined),
    ...overrides,
  };
}

function makePopulatedQuery(result: unknown) {
  return { populate: vi.fn().mockReturnThis(), lean: vi.fn().mockResolvedValue(result) };
}

beforeEach(() => {
  vi.clearAllMocks();
  (Review.aggregate as ReturnType<typeof vi.fn>).mockResolvedValue([{ avgRating: 4.5, count: 2 }]);
  (Game.findByIdAndUpdate as ReturnType<typeof vi.fn>).mockResolvedValue(undefined);
});

describe("updateOwnReview", () => {
  it("returns not_found when the review doesn't exist", async () => {
    (Review.findById as ReturnType<typeof vi.fn>).mockResolvedValueOnce(null);

    const result = await updateOwnReview(REVIEW_ID, OWNER_ID, { rating: 5, title: "T", body: "B" });

    expect(result).toEqual({ ok: false, reason: "not_found" });
  });

  it("returns forbidden when the requester doesn't own the review", async () => {
    (Review.findById as ReturnType<typeof vi.fn>).mockResolvedValueOnce(makeReviewDoc());

    const result = await updateOwnReview(REVIEW_ID, OTHER_USER_ID, { rating: 5, title: "T", body: "B" });

    expect(result).toEqual({ ok: false, reason: "forbidden" });
  });

  it("updates the review and recomputes game stats when the requester is the owner", async () => {
    const doc = makeReviewDoc();
    (Review.findById as ReturnType<typeof vi.fn>)
      .mockResolvedValueOnce(doc)
      .mockReturnValueOnce(
        makePopulatedQuery({
          _id: REVIEW_ID,
          gameId: GAME_ID,
          rating: 5,
          title: "New title",
          body: "New body",
          createdAt: new Date(),
          updatedAt: new Date(),
          userId: { _id: OWNER_ID, name: "Ada" },
        })
      );

    const result = await updateOwnReview(REVIEW_ID, OWNER_ID, {
      rating: 5,
      title: "New title",
      body: "New body",
    });

    expect(doc.save).toHaveBeenCalledTimes(1);
    expect(doc.rating).toBe(5);
    expect(doc.title).toBe("New title");
    expect(Game.findByIdAndUpdate).toHaveBeenCalledWith(GAME_ID, { avgRating: 4.5, reviewCount: 2 });
    expect(result.ok).toBe(true);
    if (result.ok) {
      expect(result.data.title).toBe("New title");
      expect(result.data.author.name).toBe("Ada");
    }
  });
});

describe("deleteOwnReview", () => {
  it("returns not_found when the review doesn't exist", async () => {
    (Review.findById as ReturnType<typeof vi.fn>).mockResolvedValueOnce(null);

    const result = await deleteOwnReview(REVIEW_ID, OWNER_ID);

    expect(result).toEqual({ ok: false, reason: "not_found" });
  });

  it("returns forbidden when the requester doesn't own the review", async () => {
    (Review.findById as ReturnType<typeof vi.fn>).mockResolvedValueOnce(makeReviewDoc());

    const result = await deleteOwnReview(REVIEW_ID, OTHER_USER_ID);

    expect(result).toEqual({ ok: false, reason: "forbidden" });
  });

  it("deletes the review and recomputes game stats when the requester is the owner", async () => {
    const doc = makeReviewDoc();
    (Review.findById as ReturnType<typeof vi.fn>).mockResolvedValueOnce(doc);

    const result = await deleteOwnReview(REVIEW_ID, OWNER_ID);

    expect(doc.deleteOne).toHaveBeenCalledTimes(1);
    expect(Game.findByIdAndUpdate).toHaveBeenCalledWith(GAME_ID, { avgRating: 4.5, reviewCount: 2 });
    expect(result).toEqual({ ok: true, data: null });
  });
});
