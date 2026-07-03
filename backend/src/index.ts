import express from "express";
import dotenv from "dotenv";
import { connectDB } from "./config/db";
import menuRoutes from "./routes/menuRoutes";
import cors from "cors";
import orderRoutes from "./routes/orderRoutes";

dotenv.config();

const app = express();
app.use(cors());
app.use(express.json());
// Connect to MongoDB
connectDB();

app.use("/api/menu", menuRoutes);
app.use("/api/orders", orderRoutes);

app.get("/", (req, res) => {
  res.send("Backend is running 🚀");
});

const PORT = 4000;

app.listen(PORT, "0.0.0.0", () => {
  console.log("Server running on port", PORT);
});