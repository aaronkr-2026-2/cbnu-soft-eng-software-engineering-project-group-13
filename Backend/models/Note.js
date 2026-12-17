import mongoose from "mongoose";

const noteSchema = new mongoose.Schema(
  {
    userId: { type: String, required: true, index: true },
    title: { type: String, default: "", required: true, trim: true },
    content: { type: String, default: "" },
    tags: [{ type: String, trim: true }],
    image: { type: String, default: "" },
    pinned: { type: Boolean, default: false },
  },
  { timestamps: true },
);

export default mongoose.model("Note", noteSchema);
