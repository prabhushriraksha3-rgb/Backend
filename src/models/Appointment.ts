
import mongoose, { Schema, Document } from "mongoose";

export interface IAppointment extends Document {
    user: mongoose.Types.ObjectId;
    date: string;
    time: string;
    status: "Pending" | "Confirmed" | "Cancelled" | "Completed";
}

const appointmentSchema = new Schema<IAppointment>(
    {
        user: {
            type: Schema.Types.ObjectId,
            ref: "User",
            required: true
        },

        date: {
            type: String,
            required: true
        },

        time: {
            type: String,
            required: true
        },

        status: {
            type: String,
            enum: ["Pending", "Confirmed", "Cancelled", "Completed"],
            default: "Pending"
        }
    },
    { timestamps: true }
);

// Prevent duplicate active bookings
appointmentSchema.index(
    { date: 1, time: 1 },
    {
        unique: true,
        partialFilterExpression: {
            status: { $in: ["Pending", "Confirmed"] }
        }
    }
);

const Appointment = mongoose.model<IAppointment>(
    "Appointment",
    appointmentSchema
);

export default Appointment;
