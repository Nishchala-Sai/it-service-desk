import "dotenv/config";
import express from "express";
import mongoose from "mongoose";
import ticketRoutes from "./routes/tickets.js";
import dns from "node:dns";

const app = express();
app.use((req, res, next) => {
    console.log(`${req.method} ${req.url}`);
    next();
});
app.use(express.json());
app.use("/api/tickets", ticketRoutes);
const PORT = process.env.PORT || 5000;

app.get("/api/health", (req, res) => {
    res.json({status: "ok", time: new Date().toISOString()});
});

app.use((req,res)=>{
    res.status(404).json({error: `Route ${req.method} ${req.url} not found`});
});
app.use((err, req, res, next) => {
  if (err.type === "entity.parse.failed") {
    return res.status(400).json({ error: "Invalid JSON in request body" });
  }
    if (err.name === "ValidationError") {
    return res.status(400).json({ error: err.message });
  }
  console.error(err);
  res.status(500).json({ error: "Something went wrong" });
});
dns.setServers(["8.8.8.8", "1.1.1.1"]);
async function start() {
  try {
    await mongoose.connect(process.env.MONGODB_URI);
    console.log("Connected to MongoDB");
    app.listen(PORT, () => {
      console.log(`Server running on http://localhost:${PORT}`);
    });
  } catch (err) {
    console.error("Could not connect to MongoDB:", err.message);
    process.exit(1);
  }
}

start();