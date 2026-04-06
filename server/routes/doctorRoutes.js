// server/routes/doctorRoutes.js
import express from "express";
import {
  addDoctor,
  getDoctors,
  updateDoctor,
  deleteDoctor,
  bookAppointment,
  getAppointments,
  updateAppointmentStatus,
} from "../controllers/doctorController.js";
import { verifyToken } from "../middleware/authMiddleware.js";

const router = express.Router();

// Doctor CRUD (admin only ideally)
router.post("/", addDoctor); // add doctor
router.get("/", getDoctors); // get all doctors
router.put("/:id", updateDoctor); // update doctor
router.delete("/:id", deleteDoctor); // delete doctor

// Appointment (authenticated user)
router.post("/book", verifyToken, bookAppointment); // book appointment
router.get("/appointments", verifyToken, getAppointments); // list appointments
router.put("/appointments/:id", verifyToken, updateAppointmentStatus);
export default router;
