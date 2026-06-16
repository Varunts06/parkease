import { Router } from "express";
import {
  db, waitingListTable, notificationsTable, loyaltyPointsTable, favoriteLocationsTable, parkingLocationsTable
} from "@workspace/db";
import { eq, and } from "drizzle-orm";
import { JoinWaitingListBody, MarkNotificationReadParams, AddFavoriteBody } from "@workspace/api-zod";

const router = Router();

// Waiting list
router.get("/waiting-list", async (req, res) => {
  const locationId = req.query.location_id ? parseInt(req.query.location_id as string) : undefined;
  let entries = await db.select().from(waitingListTable);
  if (locationId) entries = entries.filter(e => e.locationId === locationId);
  return res.json(entries);
});

router.post("/waiting-list", async (req, res) => {
  const parsed = JoinWaitingListBody.safeParse(req.body);
  if (!parsed.success) return res.status(400).json({ error: "Validation failed" });

  const userId = parseInt(req.headers["x-user-id"] as string || "1");
  const existing = await db.select().from(waitingListTable)
    .where(and(eq(waitingListTable.userId, userId), eq(waitingListTable.locationId, parsed.data.locationId)));
  const queuePosition = existing.length + 1;

  const [entry] = await db.insert(waitingListTable).values({
    userId,
    locationId: parsed.data.locationId,
    vehicleType: parsed.data.vehicleType,
    queuePosition,
    estimatedWaitMinutes: queuePosition * 15,
    status: "waiting",
  }).returning();
  return res.status(201).json(entry);
});

// Notifications
router.get("/notifications", async (req, res) => {
  const userId = parseInt(req.headers["x-user-id"] as string || "1");
  const notifications = await db.select().from(notificationsTable)
    .where(eq(notificationsTable.userId, userId))
    .orderBy(notificationsTable.createdAt);
  return res.json(notifications.reverse());
});

router.patch("/notifications/:id/read", async (req, res) => {
  const id = parseInt(req.params.id);
  const [notification] = await db.update(notificationsTable)
    .set({ isRead: true })
    .where(eq(notificationsTable.id, id))
    .returning();
  if (!notification) return res.status(404).json({ error: "Notification not found" });
  return res.json(notification);
});

// Loyalty
router.get("/loyalty", async (req, res) => {
  const userId = parseInt(req.headers["x-user-id"] as string || "1");
  const [loyalty] = await db.select().from(loyaltyPointsTable).where(eq(loyaltyPointsTable.userId, userId)).limit(1);

  if (!loyalty) {
    return res.json({ points: 0, totalBookings: 0, freeHoursEarned: 0, nextMilestone: 100 });
  }

  const nextMilestone = Math.ceil(loyalty.totalBookings / 100) * 100;
  return res.json({
    points: loyalty.points,
    totalBookings: loyalty.totalBookings,
    freeHoursEarned: loyalty.freeHoursEarned,
    nextMilestone,
  });
});

// Favorites
router.get("/favorites", async (req, res) => {
  const userId = parseInt(req.headers["x-user-id"] as string || "1");
  const favorites = await db.select().from(favoriteLocationsTable).where(eq(favoriteLocationsTable.userId, userId));
  const locations = await Promise.all(
    favorites.map(async (f) => {
      const [loc] = await db.select().from(parkingLocationsTable).where(eq(parkingLocationsTable.id, f.locationId)).limit(1);
      return loc;
    })
  );
  return res.json(locations.filter(Boolean));
});

router.post("/favorites", async (req, res) => {
  const parsed = AddFavoriteBody.safeParse(req.body);
  if (!parsed.success) return res.status(400).json({ error: "Validation failed" });

  const userId = parseInt(req.headers["x-user-id"] as string || "1");
  const [fav] = await db.insert(favoriteLocationsTable).values({
    userId,
    locationId: parsed.data.locationId,
  }).returning();
  return res.status(201).json(fav);
});

router.delete("/favorites/:locationId", async (req, res) => {
  const locationId = parseInt(req.params.locationId);
  const userId = parseInt(req.headers["x-user-id"] as string || "1");
  await db.delete(favoriteLocationsTable)
    .where(and(eq(favoriteLocationsTable.userId, userId), eq(favoriteLocationsTable.locationId, locationId)));
  return res.status(204).send();
});

export default router;
