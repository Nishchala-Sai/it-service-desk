import express from "express";
import ticketRoutes from "./routes/tickets.js";

const app = express();
app.use((req, res, next) => {
    console.log(`${req.method} ${req.url}`);
    next();
});
app.use(express.json());
app.use("/api/tickets", ticketRoutes);
const PORT = 5000;

app.get("/api/health", (req, res) => {
    res.json({status: "ok", time: new Date().toISOString()});
});
app.get("/api/crash",()=>{
    throw new Error("Test crash");
});
app.use((req,res)=>{
    res.status(404).json({error: `Route ${req.method} ${req.url} not found`});
});
app.use((err,req,res,next)=>{
    console.error(err);
    res.status(500).json({error: "Something went wrong"});
});

app.listen(PORT, () => {
    console.log("Server is running on http://localhost:" + PORT);
});