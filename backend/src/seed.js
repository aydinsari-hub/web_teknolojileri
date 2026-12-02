import "dotenv/config";
import crypto from "node:crypto";
import bcrypt from "bcryptjs";
import mongoose from "mongoose";
import { connectDatabase } from "./config/database.js";
import { Event } from "./models/event-model.js";
import { User } from "./models/user-model.js";
import { seedEvents } from "./data/seed-events.js";

await connectDatabase();
await Event.deleteMany({});
await User.deleteMany({});

const randomPassword = crypto.randomBytes(16).toString("hex");
const passwordHash = await bcrypt.hash(randomPassword, 10);
const seedUser = await User.create({
  name: "Kampüs Editörü",
  email: "seed@kampus.edu.tr",
  passwordHash,
});

const created = await Event.insertMany(
  seedEvents.map((event) => ({ ...event, owner: seedUser._id }))
);
console.log(`1 seed kullanıcısı ve ${created.length} etkinlik eklendi`);
await mongoose.disconnect();
