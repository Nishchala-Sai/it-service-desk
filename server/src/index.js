import express from "express";

const app = express();
app.use((req, res, next) => {
    console.log(`${req.method} ${req.url}`);
    next();
});
const PORT = 5000;
app.use(express.json());

app.get("/api/health", (req, res) => {
    res.json({ status: "running", time: new Date().toISOString() });
});

app.listen(PORT, () => {
    console.log("Server is running on http://localhost:" + PORT);
});