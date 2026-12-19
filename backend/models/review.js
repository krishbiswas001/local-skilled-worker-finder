import { Schema, model } from "mongoose";

const ReportSchema = new Schema(
  {
    booking: { type: Schema.Types.ObjectId, ref: "Booking", required: true },
    reporter: { type: Schema.Types.ObjectId, ref: "User", required: true },
    worker: { type: Schema.Types.ObjectId, ref: "User", required: true },
    reason: {
      type: String,
      enum: ["no_show", "bad_quality", "overcharge", "other"],
      required: true,
    },
    details: { type: String, trim: true },
    photo: { type: Schema.Types.ObjectId, ref: "Photo" },
    status: { type: String, enum: ["open", "resolved"], default: "open" },
    adminAction: {
      type: String,
      enum: ["none", "warned", "suspended", "banned"],
      default: "none",
    },
    adminNote: { type: String, trim: true },
    resolvedBy: { type: Schema.Types.ObjectId, ref: "User" },
  },
  { timestamps: true }
);

const Report = model("Report", ReportSchema);
export default Report;
