import { Router } from "express";
import {
  db, bookingsTable, parkingSlotsTable, parkingLocationsTable, vehiclesTable, loyaltyPointsTable, notificationsTable
} from "@workspace/db";
import { eq, and } from "drizzle-orm";
import { CreateBookingBody, UpdateBookingBody } from "@workspace/api-zod";
import crypto from "crypto";

const router = Router();

async function enrichBooking(booking: typeof bookingsTable.$inferSelect) {
  const [location] = await db.select().from(parkingLocationsTable).where(eq(parkingLocationsTable.id, booking.locationId)).limit(1);
  const [slot] = await db.select().from(parkingSlotsTable).where(eq(parkingSlotsTable.id, booking.slotId)).limit(1);
  const [vehicle] = await db.select().from(vehiclesTable).where(eq(vehiclesTable.id, booking.vehicleId)).limit(1);
  return {
    ...booking,
    locationName: location?.name ?? null,
    slotNumber: slot?.slotNumber ?? null,
    vehicleNumber: vehicle?.vehicleNumber ?? null,
  };
}

router.get("/bookings", async (req, res) => {
  const userId = parseInt(req.headers["x-user-id"] as string || "1");
  const bookings = await db.select().from(bookingsTable).where(eq(bookingsTable.userId, userId));
  const enriched = await Promise.all(bookings.map(enrichBooking));
  return res.json(enriched);
});

router.post("/bookings", async (req, res) => {
  const parsed = CreateBookingBody.safeParse(req.body);
  if (!parsed.success) return res.status(400).json({ error: "Validation failed", details: parsed.error });

  const userId = parseInt(req.headers["x-user-id"] as string || "1");
  const { slotId, locationId, vehicleId, startTime, endTime } = parsed.data;

  const [slot] = await db.select().from(parkingSlotsTable).where(eq(parkingSlotsTable.id, slotId)).limit(1);
  if (!slot || slot.status !== "available") {
    return res.status(400).json({ error: "Slot is not available" });
  }

  const start = new Date(startTime);
  const end = endTime ? new Date(endTime) : new Date(start.getTime() + 2 * 60 * 60 * 1000);
  const hours = Math.max(1, (end.getTime() - start.getTime()) / (1000 * 60 * 60));
  const totalAmount = parseFloat((slot.pricePerHour * hours).toFixed(2));
  const qrCode = crypto.randomBytes(16).toString("hex").toUpperCase();

  const [booking] = await db.insert(bookingsTable).values({
    userId,
    slotId,
    locationId,
    vehicleId,
    startTime: start,
    endTime: end,
    status: "active",
    totalAmount,
    qrCode,
  }).returning();

  await db.update(parkingSlotsTable).set({ status: "occupied" }).where(eq(parkingSlotsTable.id, slotId));

  await db.insert(notificationsTable).values({
    userId,
    title: "Booking Confirmed",
    message: `Your parking slot has been booked successfully. Booking ID: #${booking.id}`,
    type: "booking",
    isRead: false,
  });

  const enriched = await enrichBooking(booking);
  return res.status(201).json(enriched);
});

router.get("/bookings/:id", async (req, res) => {
  const id = parseInt(req.params.id);
  const [booking] = await db.select().from(bookingsTable).where(eq(bookingsTable.id, id)).limit(1);
  if (!booking) return res.status(404).json({ error: "Booking not found" });
  const enriched = await enrichBooking(booking);
  return res.json(enriched);
});

router.patch("/bookings/:id", async (req, res) => {
  const id = parseInt(req.params.id);
  const parsed = UpdateBookingBody.safeParse(req.body);
  if (!parsed.success) return res.status(400).json({ error: "Validation failed" });

  const [updated] = await db.update(bookingsTable)
    .set(parsed.data as any)
    .where(eq(bookingsTable.id, id))
    .returning();
  if (!updated) return res.status(404).json({ error: "Booking not found" });
  const enriched = await enrichBooking(updated);
  return res.json(enriched);
});

router.post("/bookings/:id/cancel", async (req, res) => {
  const id = parseInt(req.params.id);
  const [booking] = await db.select().from(bookingsTable).where(eq(bookingsTable.id, id)).limit(1);
  if (!booking) return res.status(404).json({ error: "Booking not found" });

  const [updated] = await db.update(bookingsTable)
    .set({ status: "cancelled" })
    .where(eq(bookingsTable.id, id))
    .returning();

  await db.update(parkingSlotsTable).set({ status: "available" }).where(eq(parkingSlotsTable.id, booking.slotId));

  const userId = booking.userId;
  await db.insert(notificationsTable).values({
    userId,
    title: "Booking Cancelled",
    message: `Booking #${id} has been cancelled.`,
    type: "cancellation",
    isRead: false,
  });

  const enriched = await enrichBooking(updated);
  return res.json(enriched);
});

export default router;
