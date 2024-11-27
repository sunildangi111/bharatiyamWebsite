import express from "express";
import Event from "../models/Event.js";

const router = express.Router();

// @route GET /api/events
router.get("/", async (req, res) => {
  try {
    const events = await Event.find();
    res.json(events);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

// @route POST /api/events
router.post("/", async (req, res) => {
  const { title, description, date, location } = req.body;
  try {
    const newEvent = new Event({ title, description, date, location });
    await newEvent.save();
    res.status(201).json(newEvent);
  } catch (err) {
    res.status(400).json({ message: err.message });
  }
});

export default router;
