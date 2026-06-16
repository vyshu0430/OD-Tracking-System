import express from "express";
import multer from "multer";
import OdRequest from "../models/OdRequest.js";

const router = express.Router();

// Setup multer for file uploads
const storage = multer.diskStorage({
  destination: (req, file, cb) => cb(null, "uploads/"),
  filename: (req, file, cb) => cb(null, Date.now() + "-" + file.originalname),
});

const upload = multer({ storage });

// POST route to store OD request
router.post("/submit", upload.single("file"), async (req, res) => {
  try {
    const { regNo, name, category, year, section, reason } = req.body;
    const filePath = req.file.path;

    const newRequest = new OdRequest({
      regNo,
      name,
      category,
      year,
      section,
      reason,
      filePath,
    });

    await newRequest.save();
    res.status(200).json({ message: "OD Request submitted successfully" });
  } catch (error) {
    res.status(500).json({ message: "Failed to submit request", error });
  }
});

export default router;
