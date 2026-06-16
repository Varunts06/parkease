import { pgTable, serial, text, timestamp, integer, boolean, numeric, real } from "drizzle-orm/pg-core";
import { createInsertSchema } from "drizzle-zod";
import { z } from "zod/v4";

export const parkingLocationsTable = pgTable("parking_locations", {
  id: serial("id").primaryKey(),
  name: text("name").notNull(),
  address: text("address").notNull(),
  city: text("city").notNull(),
  latitude: real("latitude"),
  longitude: real("longitude"),
  totalSlots: integer("total_slots").notNull().default(0),
  availableSlots: integer("available_slots").notNull().default(0),
  pricePerHour: real("price_per_hour").notNull().default(40),
  locationType: text("location_type").notNull().default("street"),
  isCovered: boolean("is_covered").notNull().default(false),
  hasEVCharging: boolean("has_ev_charging").notNull().default(false),
  hasVIP: boolean("has_vip").notNull().default(false),
  rating: real("rating"),
  reviewCount: integer("review_count").notNull().default(0),
  providerId: integer("provider_id").notNull(),
  imageUrl: text("image_url"),
  createdAt: timestamp("created_at").notNull().defaultNow(),
});

export const parkingSlotsTable = pgTable("parking_slots", {
  id: serial("id").primaryKey(),
  locationId: integer("location_id").notNull(),
  slotNumber: text("slot_number").notNull(),
  vehicleType: text("vehicle_type").notNull().default("car"), // bike | car | ev | vip | handicapped
  status: text("status").notNull().default("available"), // available | occupied | reserved | maintenance
  pricePerHour: real("price_per_hour").notNull().default(40),
  isCovered: boolean("is_covered").notNull().default(false),
  floor: text("floor"),
  createdAt: timestamp("created_at").notNull().defaultNow(),
});

export const insertParkingLocationSchema = createInsertSchema(parkingLocationsTable).omit({ id: true, createdAt: true });
export const insertParkingSlotSchema = createInsertSchema(parkingSlotsTable).omit({ id: true, createdAt: true });

export type InsertParkingLocation = z.infer<typeof insertParkingLocationSchema>;
export type ParkingLocation = typeof parkingLocationsTable.$inferSelect;
export type InsertParkingSlot = z.infer<typeof insertParkingSlotSchema>;
export type ParkingSlot = typeof parkingSlotsTable.$inferSelect;
