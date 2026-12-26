import {Router} from "express";
import mongoose from "mongoose";
import Ticket from "../models/Ticket.js";
import { validateId } from "../middleware/validateId.js";

const router = Router();

router.get("/", async (req, res) => {
  const filter = {};
  if (typeof req.query.status === "string") {
    filter.status = req.query.status;
  }
  const tickets = await Ticket.find(filter).sort({ createdAt: -1 });
  res.json(tickets);
});

router.get("/:id", validateId, async (req, res) => {
  
  const ticket = await Ticket.findById(req.params.id);
  if (!ticket) {
    return res.status(404).json({ error: "Ticket not found" });
  }
  res.json(ticket);
});

router.post("/", async (req, res) => {
  const { title, description, priority } = req.body?? {};
  
    const ticket = await Ticket.create({ title, description, priority });
    res.status(201).json(ticket);
  
    
  }
);

router.patch("/:id", validateId,async (req, res) => {
  

  const allowedFields = ["title", "description", "category", "priority", "status"];
  const body= req.body?? {};
  const updates = {};
  for (const field of allowedFields) {
    if (body[field] !== undefined) {
      updates[field] = body[field];
    }
  }

  if (Object.keys(updates).length === 0) {
    return res.status(400).json({ error: "No valid fields to update" });
  }

  
    const ticket = await Ticket.findByIdAndUpdate(req.params.id, updates, {
      returnDocument: "after",
      runValidators: true,
    });
    if (!ticket) {
      return res.status(404).json({ error: "Ticket not found" });
    }
    res.json(ticket);
  
  
});
router.delete("/:id", validateId, async (req, res) => {
  const ticket = await Ticket.findByIdAndDelete(req.params.id);
  if (!ticket) {
    return res.status(404).json({ error: "Ticket not found" });
  }
  res.status(204).end();
});
export default router;