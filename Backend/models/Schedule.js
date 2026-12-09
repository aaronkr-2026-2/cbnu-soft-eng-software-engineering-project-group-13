import mongoose from "mongoose";

const scheduleSchema = new mongoose.Schema(
  {
    userId: { type: String, required: true, index: true },
    title: { type: String, required: true, trim: true },
    description: { type: String, default: "" },
    startAt: { type: Date, required: true },
    endAt: { type: Date },
    completed: { type: Boolean, default: false },
  },
  { timestamps: true },
);

export default mongoose.model("Schedule", scheduleSchema);
