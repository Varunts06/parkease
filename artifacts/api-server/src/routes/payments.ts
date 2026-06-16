import { Router } from "express";
import { db, paymentsTable, notificationsTable } from "@workspace/db";
import { eq } from "drizzle-orm";
import { CreatePaymentBody } from "@workspace/api-zod";
import crypto from "crypto";

const router = Router();

router.get("/payments", async (req, res) => {
  const userId = parseInt(req.headers["x-user-id"] as string || "1");
  const payments = await db.select().from(paymentsTable).where(eq(paymentsTable.userId, userId));
  return res.json(payments);
});

router.post("/payments", async (req, res) => {
  const parsed = CreatePaymentBody.safeParse(req.body);
  if (!parsed.success) return res.status(400).json({ error: "Validation failed" });

  const userId = parseInt(req.headers["x-user-id"] as string || "1");
  const transactionId = parsed.data.transactionId || `TXN${crypto.randomBytes(6).toString("hex").toUpperCase()}`;

  const [payment] = await db.insert(paymentsTable).values({
    bookingId: parsed.data.bookingId,
    userId,
    amount: parsed.data.amount,
    paymentMethod: parsed.data.paymentMethod,
    status: "success",
    transactionId,
  }).returning();

  await db.insert(notificationsTable).values({
    userId,
    title: "Payment Successful",
    message: `Payment of ₹${parsed.data.amount} via ${parsed.data.paymentMethod.toUpperCase()} was successful. Transaction ID: ${transactionId}`,
    type: "payment",
    isRead: false,
  });

  return res.status(201).json(payment);
});

router.get("/payments/:id", async (req, res) => {
  const id = parseInt(req.params.id);
  const [payment] = await db.select().from(paymentsTable).where(eq(paymentsTable.id, id)).limit(1);
  if (!payment) return res.status(404).json({ error: "Payment not found" });
  return res.json(payment);
});

export default router;
