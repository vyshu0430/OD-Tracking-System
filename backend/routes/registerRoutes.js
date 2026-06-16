import express from "express";
import { registerStudent, getStudentByRegNo } from "../controllers/registerController.js";

const router = express.Router();

router.post("/", registerStudent);
router.get("/:regNo", getStudentByRegNo);

export default router;
