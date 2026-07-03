import express from "express";
import mongoose from "mongoose";
import cors from "cors"; // 👈 ADD THIS
import menuRoutes from "./routes/menuRoutes";

const app = express();

// ✅ MIDDLEWARE (IMPORTANT ORDER)
app.use(cors());        // 👈 ADD HERE
app.use(express.json()); // 👈 you already have this

// routes
app.use("/api/menu", menuRoutes);

// database
mongoose.connect("mongodb://127.0.0.1:27017/dineflow")
  .then(() => console.log("MongoDB Connected"))
  .catch((err) => console.log(err));

// start server
app.listen(5000, () => {
  console.log("Server running on port 5000");
});