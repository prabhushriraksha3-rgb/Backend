import express = require("express");
import {
    createAppointment,
    getAppointments,
    updateAppointment,
    deleteAppointment
} from "../controllers/appointmentController";

import authMiddleware from "../middleware/authMiddleware";

const router = express.Router();

// All appointment routes require login
router.use(authMiddleware);

// Create appointment
router.post("/", createAppointment);

// Get all appointments
router.get("/", getAppointments);

// Update appointment
router.put("/:id", updateAppointment);

// Delete appointment
router.delete("/:id", deleteAppointment);

export default router;