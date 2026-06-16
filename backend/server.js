import express from "express";
import mongoose from "mongoose";
import cors from "cors";
import dotenv from "dotenv";
import registerRoutes from "./routes/registerRoutes.js";
import odRequestRoutes from "./routes/odRequestRoutes.js";
import studentRoutes from "./routes/studentRoutes.js";
import loginRoute from "./routes/loginRoute.js";

dotenv.config();

const app = express();
const PORT = process.env.PORT || 5000;

// Middleware
app.use(cors());
app.use(express.json());
app.use("/uploads", express.static("uploads"));

// Routes
app.use("/api/register", registerRoutes);
app.use("/api/odrequests", odRequestRoutes);
app.use("/api/students", studentRoutes);
app.use("/api", loginRoute);

// DB Connection
mongoose.connect(process.env.MONGO_URI)
  .then(() => console.log("MongoDB connected"))
  .catch((err) => console.error("MongoDB connection error:", err));

app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});
