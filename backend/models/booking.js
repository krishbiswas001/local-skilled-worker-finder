import { Schema, model } from "mongoose";
import PointSchema from "./point.js";

const OfferSchema = new Schema(
  {
    by: { type: String, enum: ["customer", "worker"], required: true },
    price: { type: Number, min: 0, required: true },
    createdAt: { type: Date, default: Date.now },
  },
  { _id: false }
);

const BookingSchema = new Schema(
  {
    customer: { type: Schema.Types.ObjectId, ref: "User", required: true },
    worker: { type: Schema.Types.ObjectId, ref: "User", required: true },
    service: { type: String, enum: ["plumber", "electrician", "mason"], required: true },
    problemDescription: { type: String, required: true, trim: true },
    problemPhoto: { type: Schema.Types.ObjectId, ref: "Photo" },
    emergency: { type: Boolean, default: false },
    customerLocation: { type: PointSchema, required: true },
    offers: {
      type: [OfferSchema],
      validate: {
        validator: (offers) => offers.length > 0,
        message: "At least one offer is required",
      },
    },
    agreedPrice: { type: Number, min: 0 },
    status: {
      type: String,
      enum: ["requested", "accepted", "in_progress", "done", "cancelled"],
      default: "requested",
    },
    acceptedAt: Date,
    startedAt: Date,
    completedAt: Date,
    cancelledBy: { type: Schema.Types.ObjectId, ref: "User" },
    cancelReason: { type: String, trim: true },
    payment: {
      method: { type: String, enum: ["cash", "esewa", "khalti"], default: "cash" },
      status: { type: String, enum: ["pending", "paid"], default: "pending" },
    },
  },
  { timestamps: true }
);

BookingSchema.index({ customer: 1, createdAt: -1 });
BookingSchema.index({ worker: 1, status: 1 });

const Booking = model("Booking", BookingSchema);
export default Booking;
