import { Router } from "express";
import { db, vehiclesTable } from "@workspace/db";
import { eq } from "drizzle-orm";
import { CreateVehicleBody } from "@workspace/api-zod";

const router = Router();

router.get("/vehicles", async (req, res) => {
  const userId = parseInt(req.headers["x-user-id"] as string || "1");
  const vehicles = await db.select().from(vehiclesTable).where(eq(vehiclesTable.userId, userId));
  return res.json(vehicles);
});

router.post("/vehicles", async (req, res) => {
  const parsed = CreateVehicleBody.safeParse(req.body);
  if (!parsed.success) return res.status(400).json({ error: "Validation failed" });

  const userId = parseInt(req.headers["x-user-id"] as string || "1");
  const [vehicle] = await db.insert(vehiclesTable).values({
    userId,
    vehicleNumber: parsed.data.vehicleNumber,
    vehicleType: parsed.data.vehicleType,
    make: parsed.data.make ?? null,
    model: parsed.data.model ?? null,
  }).returning();
  return res.status(201).json(vehicle);
});

router.delete("/vehicles/:id", async (req, res) => {
  const id = parseInt(req.params.id);
  await db.delete(vehiclesTable).where(eq(vehiclesTable.id, id));
  return res.status(204).send();
});

export default router;
