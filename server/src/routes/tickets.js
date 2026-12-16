import {Router} from "express";
import mongoose from "mongoose";
import Ticket from "../models/Ticket.js";
const router = Router();

router.get("/", async (req, res) => {
  const filter = {};
  if (typeof req.query.status === "string") {
    filter.status = req.query.status;
  }
  const tickets = await Ticket.find(filter).sort({ createdAt: -1 });
  res.json(tickets);
});

router.get("/:id", async (req, res) => {
  if (!mongoose.isObjectIdOrHexString(req.params.id)) {
    return res.status(400).json({ error: "Invalid ticket id" });
  }
  const ticket = await Ticket.findById(req.params.id);
  if (!ticket) {
    return res.status(404).json({ error: "Ticket not found" });
  }
  res.json(ticket);
});

router.post("/", async (req, res) => {
  const { title, description, priority } = req.body;
  try {
    const ticket = await Ticket.create({ title, description, priority });
    res.status(201).json(ticket);
  } catch (err) {
    if (err.name === "ValidationError") {
      return res.status(400).json({ error: err.message });
    }
    throw err;
  }
});

router.patch("/:id", async (req, res) => {
  if (!mongoose.isObjectIdOrHexString(req.params.id)) {
    return res.status(400).json({ error: "Invalid ticket id" });
  }

  const allowedFields = ["title", "description", "category", "priority", "status"];
  const updates = {};
  for (const field of allowedFields) {
    if (req.body[field] !== undefined) {
      updates[field] = req.body[field];
    }
  }

  if (Object.keys(updates).length === 0) {
    return res.status(400).json({ error: "No valid fields to update" });
  }

  try {
    const ticket = await Ticket.findByIdAndUpdate(req.params.id, updates, {
      returnDocument: "after",
      runValidators: true,
    });
    if (!ticket) {
      return res.status(404).json({ error: "Ticket not found" });
    }
    res.json(ticket);
  } catch (err) {
    if (err.name === "ValidationError") {
      return res.status(400).json({ error: err.message });
    }
    throw err;
  }
});

export default router;