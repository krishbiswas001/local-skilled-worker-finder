import { Schema, model } from "mongoose";

const PortfolioSchema = new Schema(
  {
    worker: { type: Schema.Types.ObjectId, ref: "User", required: true },
    title: { type: String, required: true, trim: true },
    description: { type: String, trim: true },
    photo: { type: Schema.Types.ObjectId, ref: "Photo", required: true },
  },
  { timestamps: true }
);

const Portfolio = model("Portfolio", PortfolioSchema);
export default Portfolio;
