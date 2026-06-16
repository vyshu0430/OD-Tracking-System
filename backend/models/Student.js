import mongoose from "mongoose";
const studentSchema = new mongoose.Schema({
  name: String,
  regNumber: { type: String, unique: true },
  year: String,
  section: String,
  department: String,
  phone: String,
  email: { type: String, unique: true },
  password: String,
  categories: [String] // Example: ["NCC", "SAC", "VSC"]
});

export default mongoose.model("Student", studentSchema);
