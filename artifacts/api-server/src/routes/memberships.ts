import { Router } from "express";
import { db, membershipPlansTable, membershipsTable, usersTable, notificationsTable } from "@workspace/db";
import { eq } from "drizzle-orm";
import { CreateMembershipBody } from "@workspace/api-zod";

const router = Router();

router.get("/memberships/plans", async (req, res) => {
  const plans = await db.select().from(membershipPlansTable);
  return res.json(plans);
});

router.get("/memberships", async (req, res) => {
  const userId = parseInt(req.headers["x-user-id"] as string || "1");
  const memberships = await db.select().from(membershipsTable).where(eq(membershipsTable.userId, userId));
  const enriched = await Promise.all(memberships.map(async (m) => {
    const [plan] = await db.select().from(membershipPlansTable).where(eq(membershipPlansTable.id, m.planId)).limit(1);
    return { ...m, planName: plan?.name ?? null };
  }));
  return res.json(enriched);
});

router.post("/memberships", async (req, res) => {
  const parsed = CreateMembershipBody.safeParse(req.body);
  if (!parsed.success) return res.status(400).json({ error: "Validation failed" });

  const userId = parseInt(req.headers["x-user-id"] as string || "1");
  const [plan] = await db.select().from(membershipPlansTable).where(eq(membershipPlansTable.id, parsed.data.planId)).limit(1);
  if (!plan) return res.status(404).json({ error: "Plan not found" });

  const startDate = new Date();
  const endDate = new Date(startDate.getTime() + plan.durationDays * 24 * 60 * 60 * 1000);

  const [membership] = await db.insert(membershipsTable).values({
    userId,
    planId: plan.id,
    startDate,
    endDate,
    status: "active",
  }).returning();

  await db.update(usersTable).set({ membershipStatus: plan.name }).where(eq(usersTable.id, userId));

  await db.insert(notificationsTable).values({
    userId,
    title: "Membership Activated",
    message: `Your ${plan.name} membership is now active until ${endDate.toLocaleDateString()}.`,
    type: "membership",
    isRead: false,
  });

  return res.status(201).json({ ...membership, planName: plan.name });
});

export default router;
