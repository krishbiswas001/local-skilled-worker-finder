import { Schema, model } from "mongoose";
import PointSchema from "./point.js";

const AreaSchema = new Schema(
  {
    municipality: { type: String, required: true, trim: true },
    wards: [{ type: Number, min: 1, max: 35 }],
  },
  { _id: false }
);

const WorkerProfileSchema = new Schema(
  {
    user: { type: Schema.Types.ObjectId, ref: "User", required: true, unique: true },
    service: { type: String, enum: ["plumber", "electrician", "mason"], required: true },
    experienceYears: { type: Number, min: 0, default: 0 },
    bio: { type: String, maxlength: 300, trim: true },
    areas: [AreaSchema],
    location: { type: PointSchema, required: true },
    available: { type: Boolean, default: false },
    verification: {
      type: String,
      enum: ["pending", "verified", "rejected"],
      default: "pending",
    },
    idPhoto: { type: Schema.Types.ObjectId, ref: "Photo" },
    ratingAverage: { type: Number, default: 0 },
    ratingCount: { type: Number, default: 0 },
  },
  { timestamps: true }
);

WorkerProfileSchema.index({ location: "2dsphere" });

const WorkerProfile = model("WorkerProfile", WorkerProfileSchema);
export default WorkerProfile;
