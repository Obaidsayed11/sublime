import express from "express";
import cors from "cors";

const app = express();
app.use(cors());
app.use(express.json());

let schedules = [];
app.post("/api/schedules", (req,res) => {
    const schedule = {id: Date.now(), ...req.body}
    schedules.push(schedule);
    res.json(schedule);
    })

    app.get("/api/schedules", (req,res) => {
        res.json(schedules);
    });

    app.delete("/api/schedules/:id", (req,res) => {
        const {id} = req.params;
        schedules = schedules.filter((sch) => sch.id != id);
        res.json({message: "Deleted"})
    })

  
const PORT = 5000;
app.listen(PORT, () => console.log(`✅ Server running on http://localhost:${PORT}`));