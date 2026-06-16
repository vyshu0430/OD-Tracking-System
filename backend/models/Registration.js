import mongoose from "mongoose";

const registrationSchema = new mongoose.Schema({
  fullName: String,
  registrationNumber: String,
  department: String,
  yearOfStudy: String,
  section: String,
  email: String,
  phoneNumber: String,
  category: String,
  createdAt: {
    type: Date,
    default: Date.now
  }
});

export default mongoose.model("Registration", registrationSchema);