import Registration from "../models/Registration.js";

export const registerStudent = async (req, res) => {
  try {
    const data = new Registration(req.body);
    await data.save();
    res.status(201).json({ message: "Registered successfully" });
  } catch (error) {
    res.status(500).json({ error: "Registration failed", details: error });
  }
};

export const getStudentByRegNo = async (req, res) => {
  try {
    const regNo = req.params.regNo;
    const student = await Registration.findOne({ registrationNumber: regNo });

    if (!student) {
      return res.status(404).json({ message: "Student not found" });
    }

    res.json(student);
  } catch (err) {
    res.status(500).json({ message: "Failed to fetch student", error: err.message });
  }
};
