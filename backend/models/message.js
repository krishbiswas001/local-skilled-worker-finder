import { Schema, model } from "mongoose";

const MessageSchema = new Schema(
  {
    booking: { type: Schema.Types.ObjectId, ref: "Booking", required: true },
    sender: { type: Schema.Types.ObjectId, ref: "User", required: true },
    receiver: { type: Schema.Types.ObjectId, ref: "User", required: true },
    text: { type: String, required: true, trim: true, maxlength: 1000 },
    readAt: Date,
  },
  { timestamps: true }
);

MessageSchema.index({ booking: 1, createdAt: 1 });

const Message = model("Message", MessageSchema);
export default Message;
