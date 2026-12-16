import express from "express";

const app = express();
app.use((req, res, next) => {
    console.log(`${req.method} ${req.url}`);
    next();
});
const PORT = 5000;
app.use(express.json());
const tickets = [
  { id: 1, title: "VPN keeps disconnecting", priority: "high", status: "open" },
  { id: 2, title: "Need access to finance folder", priority: "low", status: "open" },
  { id: 3, title: "Outlook crashes on startup", priority: "medium", status: "resolved" },
];
app.get("/api/tickets", (req, res) => {
    const {status} =req.query;
    if(status){
        return res.json(tickets.filter((t)=> t.status===status));
    }
    res.json(tickets);
});

app.get("/api/tickets/:id", (req, res) => {
    const id=Number(req.params.id);
    if(!Number(req.params.id)){
        return res.status(400).json({error:"ticket id must be a whole number"});
        
    }
    const ticket=tickets.find((t)=> t.id===id);
    if(!ticket){
        return res.status(404).json({error: "Ticket not found"});
    }
    res.json(ticket);
});
app.get("/api/health", (req, res) => {
    res.json({status: "ok", time: new Date().toISOString()});
});
let nextId=4;
app.post("/api/tickets",(req,res)=>{
    const {title, priority}=req.body;
    if(typeof title !== "string" || title.trim()===""){
        return res.status(400).json({error: "title is required" });
    }
    const allowedPriorities=["low", "medium", "high"];
    if(priority!=undefined && !allowedPriorities.includes(priority)){
        return res.status(400).json({error:"Priority must be low, medium or high"});
    }
    const ticket={
        id:nextId++,
        title:title.trim(),
        priority: priority?? "medium",
        status: "open"
    };
    tickets.push(ticket);
    res.status(201).json(ticket);
});
app.listen(PORT, () => {
    console.log("Server is running on http://localhost:" + PORT);
});