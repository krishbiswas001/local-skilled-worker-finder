import { Schema, model } from "mongoose";

const PriceGuideSchema = new Schema(
  {
    service: { type: String, enum: ["plumber", "electrician", "mason"], required: true },
    task: { type: String, required: true, trim: true },
    minPrice: { type: Number, required: true, min: 0 },
    maxPrice: {
      type: Number,
      required: true,
      validate: {
        validator: function (max) {
          return max >= this.minPrice;
        },
        message: "maxPrice must not be less than minPrice",
      },
    },
  },
  { timestamps: true }
);

PriceGuideSchema.index({ service: 1, task: 1 }, { unique: true });

const PriceGuide = model("PriceGuide", PriceGuideSchema);
export default PriceGuide;
