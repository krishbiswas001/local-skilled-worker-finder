import { Schema } from "mongoose";

// GeoJSON point: coordinates are [longitude, latitude] (longitude first)
const PointSchema = new Schema(
  {
    type: { type: String, enum: ["Point"], default: "Point" },
    coordinates: {
      type: [Number],
      required: true,
      validate: {
        validator: (c) => c.length === 2,
        message: "Coordinates must be [longitude, latitude]",
      },
    },
  },
  { _id: false }
);

export default PointSchema;
