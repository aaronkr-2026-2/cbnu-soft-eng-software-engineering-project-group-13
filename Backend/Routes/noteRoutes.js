import express from "express";
import Note from "../models/Note.js";
import verifyFirebaseToken from "../middleware/verifyFirebaseToken.js";

const router = express.Router();
router.use(verifyFirebaseToken);

router.get("/", async (req, res) => {
  try {
    const notes = await Note.find({ userId: req.user.uid }).sort({
      updatedAt: -1,
    });
    res.json(notes);
  } catch {
    res.status(500).json({ message: "Failed to fetch notes." });
  }
});

router.post("/", async (req, res) => {
  try {
    const { title, content, tags } = req.body;
    if (!title?.trim()) {
      return res.status(400).json({ message: "Title is required." });
    }

    const note = await Note.create({
      userId: req.user.uid,
      title: title.trim(),
      content: content ?? "",
      tags: Array.isArray(tags) ? tags : [],
    });
    res.status(201).json(note);
  } catch {
    res.status(500).json({ message: "Failed to create note." });
  }
});

router.patch("/:id", async (req, res) => {
  try {
    const note = await Note.findOneAndUpdate(
      { _id: req.params.id, userId: req.user.uid },
      { $set: req.body },
      { new: true, runValidators: true },
    );
    if (!note) return res.status(404).json({ message: "Note not found." });
    res.json(note);
  } catch {
    res.status(500).json({ message: "Failed to update note." });
  }
});

router.delete("/:id", async (req, res) => {
  try {
    const note = await Note.findOneAndDelete({
      _id: req.params.id,
      userId: req.user.uid,
    });
    if (!note) return res.status(404).json({ message: "Note not found." });
    res.json({ message: "Note deleted." });
  } catch {
    res.status(500).json({ message: "Failed to delete note." });
  }
});

export default router;
