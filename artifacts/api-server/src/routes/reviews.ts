import { Router } from "express";
import { db, reviewsTable, usersTable, parkingLocationsTable } from "@workspace/db";
import { eq } from "drizzle-orm";
import { CreateReviewBody, ListReviewsQueryParams } from "@workspace/api-zod";

const router = Router();

router.get("/reviews", async (req, res) => {
  const parsed = ListReviewsQueryParams.safeParse(req.query);
  const locationId = parsed.success ? parsed.data.location_id : undefined;

  let reviews = await db.select().from(reviewsTable);
  if (locationId) {
    reviews = reviews.filter(r => r.locationId === locationId);
  }

  const enriched = await Promise.all(reviews.map(async (r) => {
    const [user] = await db.select().from(usersTable).where(eq(usersTable.id, r.userId)).limit(1);
    return { ...r, userName: user?.name ?? null };
  }));
  return res.json(enriched);
});

router.post("/reviews", async (req, res) => {
  const parsed = CreateReviewBody.safeParse(req.body);
  if (!parsed.success) return res.status(400).json({ error: "Validation failed" });

  const userId = parseInt(req.headers["x-user-id"] as string || "1");
  const [review] = await db.insert(reviewsTable).values({
    userId,
    locationId: parsed.data.locationId,
    rating: parsed.data.rating,
    comment: parsed.data.comment ?? null,
  }).returning();

  // Update location rating
  const allReviews = await db.select().from(reviewsTable).where(eq(reviewsTable.locationId, parsed.data.locationId));
  const avgRating = allReviews.reduce((sum, r) => sum + r.rating, 0) / allReviews.length;
  await db.update(parkingLocationsTable)
    .set({ rating: Math.round(avgRating * 10) / 10, reviewCount: allReviews.length })
    .where(eq(parkingLocationsTable.id, parsed.data.locationId));

  const [user] = await db.select().from(usersTable).where(eq(usersTable.id, userId)).limit(1);
  return res.status(201).json({ ...review, userName: user?.name ?? null });
});

export default router;
