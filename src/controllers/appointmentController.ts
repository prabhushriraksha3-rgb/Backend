import { Response } from "express";
import Appointment from "../models/Appointment";
import { AuthRequest } from "../middleware/authMiddleware";

// CREATE APPOINTMENT
export const createAppointment = async (req: AuthRequest, res: Response) => {
    try {
        const { date, time } = req.body;

        if (!date || !time) {
            return res.status(400).json({
                message: "Date and time are required"
            });
        }

        const appointment = await Appointment.create({
            user: req.user!.id,
            date,
            time
        });

        return res.status(201).json({
            message: "Appointment created successfully",
            appointment
        });

    } catch (error: any) {
        if (error.code === 11000) {
            return res.status(409).json({
                message: "This time slot is already booked"
            });
        }

        return res.status(500).json({
            message: "Failed to create appointment"
        });
    }
};

// GET APPOINTMENTS
export const getAppointments = async (req: AuthRequest, res: Response) => {
    try {
        const appointments = await Appointment.find({
            user: req.user!.id
        });

        return res.status(200).json(appointments);

    } catch {
        return res.status(500).json({
            message: "Failed to fetch appointments"
        });
    }
};

// UPDATE APPOINTMENT
export const updateAppointment = async (req: AuthRequest, res: Response) => {
    try {
        const appointment = await Appointment.findOneAndUpdate(
            {
                _id: req.params.id,
                user: req.user!.id
            },
            req.body,
            { new: true, runValidators: true }
        );

        if (!appointment) {
            return res.status(404).json({
                message: "Appointment not found"
            });
        }

        return res.status(200).json({
            message: "Appointment updated successfully",
            appointment
        });

    } catch {
        return res.status(500).json({
            message: "Failed to update appointment"
        });
    }
};

// DELETE APPOINTMENT
export const deleteAppointment = async (req: AuthRequest, res: Response) => {
    try {
        const appointment = await Appointment.findOneAndDelete({
            _id: req.params.id,
            user: req.user!.id
        });

        if (!appointment) {
            return res.status(404).json({
                message: "Appointment not found"
            });
        }

        return res.status(200).json({
            message: "Appointment deleted successfully"
        });

    } catch {
        return res.status(500).json({
            message: "Failed to delete appointment"
        });
    }
};