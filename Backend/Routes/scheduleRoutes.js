import express from "express";
import Schedule from "../models/Schedule.js";
import verifyFirebaseToken from "../middleware/verifyFirebaseToken.js";

const router = express.Router();
router.use(verifyFirebaseToken);

router.get("/", async (req, res) => {
  try {
    const items = await Schedule.find({ userId: req.user.uid }).sort({
      startAt: 1,
    });
    res.json(items);
  } catch {
    res.status(500).json({ message: "Failed to fetch schedules." });
  }
});

router.post("/", async (req, res) => {
  try {
    const { title, description, startAt, endAt } = req.body;
    if (!title?.trim() || !startAt) {
      return res
        .status(400)
        .json({ message: "Title and start time are required." });
    }

    const item = await Schedule.create({
      userId: req.user.uid,
      title: title.trim(),
      description: description ?? "",
      startAt: new Date(startAt),
      endAt: endAt ? new Date(endAt) : undefined,
    });
    res.status(201).json(item);
  } catch {
    res.status(500).json({ message: "Failed to create schedule item." });
  }
});

router.patch("/:id", async (req, res) => {
  try {
    const item = await Schedule.findOneAndUpdate(
      { _id: req.params.id, userId: req.user.uid },
      { $set: req.body },
      { new: true, runValidators: true },
    );
    if (!item)
      return res.status(404).json({ message: "Schedule item not found." });
    res.json(item);
  } catch {
    res.status(500).json({ message: "Failed to update schedule item." });
  }
});

router.delete("/:id", async (req, res) => {
  try {
    const item = await Schedule.findOneAndDelete({
      _id: req.params.id,
      userId: req.user.uid,
    });
    if (!item)
      return res.status(404).json({ message: "Schedule item not found." });
    res.json({ message: "Schedule item deleted." });
  } catch {
    res.status(500).json({ message: "Failed to delete schedule item." });
  }
});

export default router;
