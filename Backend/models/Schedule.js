import mongoose from "mongoose";

const scheduleSchema = new mongoose.Schema(
  {
    userId: { type: String, required: true, index: true },
    title: { type: String, trim: true, default: "" },
    description: { type: String, default: "" },
    text: { type: String, trim: true, default: "" },
    dateKey: { type: String, trim: true, index: true },
    startAt: { type: Date, required: true },
    endAt: { type: Date },
    completed: { type: Boolean, default: false },
  },
  { timestamps: true },
);

export default mongoose.model("Schedule", scheduleSchema);
