import express from "express";
import Student from "../models/Student.js";
import bcrypt from "bcryptjs";

const router = express.Router();

// Student login endpoint
router.post("/login", async (req, res) => {
    const { regNumber, password } = req.body;
  
    try {
      const user = await Student.findOne({ regNumber });
      
      if (!user) return res.status(404).json({ success: false, message: "Student not found" });
  
      const isMatch = await bcrypt.compare(password, user.password);
      if (!isMatch) return res.status(401).json({ success: false, message: "Invalid credentials" });
  
      res.status(200).json({ success: true, message: "Login successful", user });
    } catch (err) {
      console.error("Login error:", err);
      res.status(500).json({ success: false, message: "Server error", error: err.message });
    }
});

// Admin login endpoint (temporary solution without Faculty model)
router.post("/admin/login", async (req, res) => {
    const { regNumber, password } = req.body;
    
    try {
      // Temporary admin authentication
      // In a real application, you would have a proper admin model or table
      // For now, using a hardcoded admin credential for testing
      if (regNumber === "admin" && password === "admin123") {
        return res.status(200).json({ 
          success: true, 
          message: "Admin login successful",
          user: { regNumber, role: "admin" }
        });
      }
      
      return res.status(401).json({ success: false, message: "Invalid admin credentials" });
    } catch (err) {
      console.error("Admin login error:", err);
      res.status(500).json({ success: false, message: "Server error", error: err.message });
    }
});

export default router;