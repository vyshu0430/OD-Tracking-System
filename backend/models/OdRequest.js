import mongoose from "mongoose";

const OdRequestSchema = new mongoose.Schema({
  regNo: String,
  name: String,
  category: String,
  year: String,
  section: String,
  reason: String,
  status: {
    type: String,
    default: "Pending"
  },
  filePath: String, // To store uploaded certificate path
}, { timestamps: true });

export default mongoose.model("OdRequest", OdRequestSchema);
