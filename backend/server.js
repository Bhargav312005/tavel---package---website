import express from "express";
import mongoose from "mongoose";
import cors from "cors";
import bodyParser from "body-parser";
import dotenv from "dotenv";
import jwt from "jsonwebtoken";

import User from "./models/User.js";
import Booking from "./models/Booking.js";

dotenv.config();
console.log("Loaded URI =", process.env.MONGO_URI);

const app = express();
app.use(cors());
app.use(bodyParser.json());

const { JWT_SECRET, ADMIN_EMAIL } = process.env;

function signToken(user) {
  return jwt.sign(
    { id: user._id, email: user.email, name: user.name, isAdmin: user.isAdmin },
    JWT_SECRET
  );
}

function auth(req, res, next) {
  const header = req.headers.authorization || "";
  const [type, token] = header.split(" ");
  if (type !== "Bearer" || !token) return res.status(401).json({ message: "No token" });
  try {
    req.user = jwt.verify(token, JWT_SECRET);
    next();
  } catch {
    return res.status(401).json({ message: "Invalid token" });
  }
}

function adminOnly(req, res, next) {
  if (!req.user?.isAdmin) return res.status(403).json({ message: "Admin only" });
  next();
}

mongoose.connect(process.env.MONGO_URI)
  .then(() => console.log("✅ MongoDB Compass Connected Successfully"))
  .catch((err) => {
    console.error("❌ MongoDB Connection Error:", err);
    process.exit(1);
  });

app.get("/", (req, res) => res.send("🚀 ExploreEase Backend Connected with MongoDB Atlas!"));

app.post("/api/register", async (req, res) => {
  const { name, email, password } = req.body;
  if (!name || !email || !password)
    return res.status(400).json({ message: "Name, email & password required" });

  try {
    const existing = await User.findOne({ email });
    if (existing) return res.status(400).json({ message: "User already exists" });

    const isAdmin = ADMIN_EMAIL && email.toLowerCase() === ADMIN_EMAIL.toLowerCase();
    const user = await User.create({ name, email, password, isAdmin });

    const token = signToken(user);
    res.json({ message: "User registered successfully!", token, user });
  } catch (err) {
    res.status(500).json({ message: "Error registering user" });
  }
});

app.post("/api/login", async (req, res) => {
  const { email, password } = req.body;
  try {
    const user = await User.findOne({ email, password });
    if (!user) return res.status(401).json({ message: "Invalid credentials" });

    const token = signToken(user);
    res.json({
  message: "Login successful!",
  token: signToken(user),
  user: {
    email: user.email,
    name: user.name,         
    isAdmin: user.isAdmin
  }
});


  } catch (err) {
    res.status(500).json({ message: "Error during login" });
  }
});

app.post("/api/bookings", auth, async (req, res) => {
  try {
    await Booking.create({
      ...req.body,
      userId: req.user.id,
      userEmail: req.user.email,
      userName: req.user.name
    });
    res.json({ message: "Booking saved successfully!" });
  } catch (err) {
    res.status(500).json({ message: "Error saving booking" });
  }
});


app.get("/api/my-bookings", auth, async (req, res) => {
  try {
    const bookings = await Booking.find({ userId: req.user.id }).sort({ createdAt: -1 });
    res.json(bookings);
  } catch (err) {
    res.status(500).json({ message: "Error fetching my bookings" });
  }
});

app.get("/api/admin/bookings", auth, adminOnly, async (req, res) => {
  try {
    const bookings = await Booking.find().sort({ createdAt: -1 });
    res.json(bookings);
  } catch (err) {
    res.status(500).json({ message: "Error fetching bookings" });
  }
});

app.get("/api/admin/users", auth, adminOnly, async (req, res) => {
  try {
    const users = await User.find().sort({ name: 1 });
    res.json(users);
  } catch (err) {
    res.status(500).json({ message: "Error fetching users" });
  }
});

const PORT = process.env.PORT || 5000;
app.listen(PORT, () => console.log(`🚀 Server running on http://localhost:${PORT}`));
