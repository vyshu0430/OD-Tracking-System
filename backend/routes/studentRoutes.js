import express from "express";
import Student from "../models/Student.js";

const router = express.Router();

router.post("/signup", async (req, res) => {
  const { name, regNumber, year, section, department, phone, email, password } = req.body;

  try {
    const existingStudent = await Student.findOne({ regNumber });
    if (existingStudent) {
      return res.status(400).json({ message: "Student already exists" });
    }

    const newStudent = new Student({ name, regNumber, year, section, department, phone, email, password });
    await newStudent.save();

    res.status(201).json({ message: "Signup successful", student: newStudent });
  } catch (error) {
    res.status(500).json({ message: "Signup failed", error: error.message });
  }
});



export default router;
