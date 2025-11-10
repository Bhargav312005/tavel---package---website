import mongoose from "mongoose";

const bookingSchema = new mongoose.Schema({
  package: String,
  city: String,
  userName: String,
  userEmail: String,
  travelers: Number,
  price: Number,
  createdAt: { type: Date, default: Date.now }
});

export default mongoose.model("Booking", bookingSchema);
