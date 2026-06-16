import { Router } from "express";
import { db, parkingLocationsTable, parkingSlotsTable } from "@workspace/db";
import { eq, like, lte, and } from "drizzle-orm";
import { CreateParkingLocationBody, UpdateParkingLocationBody, CreateParkingSlotBody } from "@workspace/api-zod";

const router = Router();

router.get("/parking/locations", async (req, res) => {
  const { search, vehicle_type, max_price } = req.query as Record<string, string>;

  let locations = await db.select().from(parkingLocationsTable).orderBy(parkingLocationsTable.createdAt);

  if (search) {
    locations = locations.filter(l =>
      l.name.toLowerCase().includes(search.toLowerCase()) ||
      l.city.toLowerCase().includes(search.toLowerCase()) ||
      l.address.toLowerCase().includes(search.toLowerCase())
    );
  }
  if (max_price) {
    const maxP = parseFloat(max_price);
    locations = locations.filter(l => l.pricePerHour <= maxP);
  }

  return res.json(locations);
});

router.post("/parking/locations", async (req, res) => {
  const parsed = CreateParkingLocationBody.safeParse(req.body);
  if (!parsed.success) return res.status(400).json({ error: "Validation failed", details: parsed.error });

  const userId = parseInt(req.headers["x-user-id"] as string || "2");
  const [location] = await db.insert(parkingLocationsTable).values({
    ...parsed.data,
    providerId: userId,
    availableSlots: parsed.data.totalSlots,
    isCovered: parsed.data.isCovered ?? false,
    hasEVCharging: parsed.data.hasEVCharging ?? false,
    hasVIP: parsed.data.hasVIP ?? false,
  }).returning();

  return res.status(201).json(location);
});

router.get("/parking/locations/:id", async (req, res) => {
  const id = parseInt(req.params.id);
  const [location] = await db.select().from(parkingLocationsTable).where(eq(parkingLocationsTable.id, id)).limit(1);
  if (!location) return res.status(404).json({ error: "Location not found" });
  return res.json(location);
});

router.patch("/parking/locations/:id", async (req, res) => {
  const id = parseInt(req.params.id);
  const parsed = UpdateParkingLocationBody.safeParse(req.body);
  if (!parsed.success) return res.status(400).json({ error: "Validation failed" });

  const [updated] = await db.update(parkingLocationsTable)
    .set(parsed.data)
    .where(eq(parkingLocationsTable.id, id))
    .returning();
  if (!updated) return res.status(404).json({ error: "Location not found" });
  return res.json(updated);
});

router.delete("/parking/locations/:id", async (req, res) => {
  const id = parseInt(req.params.id);
  await db.delete(parkingLocationsTable).where(eq(parkingLocationsTable.id, id));
  return res.status(204).send();
});

router.get("/parking/locations/:id/slots", async (req, res) => {
  const id = parseInt(req.params.id);
  const slots = await db.select().from(parkingSlotsTable).where(eq(parkingSlotsTable.locationId, id));
  return res.json(slots);
});

router.post("/parking/locations/:id/slots", async (req, res) => {
  const locationId = parseInt(req.params.id);
  const parsed = CreateParkingSlotBody.safeParse({ ...req.body, locationId });
  if (!parsed.success) return res.status(400).json({ error: "Validation failed", details: parsed.error });

  const [slot] = await db.insert(parkingSlotsTable).values({
    locationId,
    slotNumber: req.body.slotNumber,
    vehicleType: req.body.vehicleType || "car",
    pricePerHour: req.body.pricePerHour || 40,
    isCovered: req.body.isCovered ?? false,
    floor: req.body.floor ?? null,
  }).returning();
  return res.status(201).json(slot);
});

router.get("/parking/recommend", async (req, res) => {
  const { vehicle_type, location_id } = req.query as Record<string, string>;

  let query = db.select().from(parkingSlotsTable).where(eq(parkingSlotsTable.status, "available"));
  let slots = await query;

  if (vehicle_type) {
    slots = slots.filter(s => s.vehicleType === vehicle_type);
  }
  if (location_id) {
    const locId = parseInt(location_id);
    slots = slots.filter(s => s.locationId === locId);
  }

  const sorted = slots.sort((a, b) => a.pricePerHour - b.pricePerHour).slice(0, 5);
  return res.json(sorted);
});

export default router;
