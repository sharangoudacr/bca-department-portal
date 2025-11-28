import express from "express";
import cors from "cors";
import authRoutes from "./routes/authRoutes.js";
import marksRoutes from "./routes/marksRoutes.js";
import materialsRoutes from "./routes/materialsRoutes.js";
import timetableRoutes from "./routes/timetableRoutes.js";
import dotenv from "dotenv";
dotenv.config();


const app = express();  // ✅ MUST be at the top before using app.use()

app.use(cors());
app.use(express.json());

// ROUTES
app.use("/api/auth", authRoutes);
app.use("/api/marks", marksRoutes);
app.use("/api/materials", materialsRoutes);
app.use("/api/timetable", timetableRoutes);

app.get("/", (req, res) => {
  res.send("Backend Running...");
});

app.listen(4000, () => {
  console.log("Server running on port 4000");
});
