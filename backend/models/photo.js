import { Schema, model } from "mongoose";

const PhotoSchema = new Schema(
  {
    owner: { type: Schema.Types.ObjectId, ref: "User", required: true },
    purpose: { type: String, enum: ["id", "portfolio", "problem"], required: true },
    contentType: {
      type: String,
      enum: ["image/jpeg", "image/png", "image/webp"],
      required: true,
    },
    size: { type: Number, required: true, max: 2 * 1024 * 1024 },
    data: { type: Buffer, required: true, select: false },
  },
  { timestamps: true }
);

PhotoSchema.index({ owner: 1, purpose: 1 });

const Photo = model("Photo", PhotoSchema);
export default Photo;
