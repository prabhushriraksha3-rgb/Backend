import express = require("express");
import cors = require("cors");

import authRoutes from "./routes/authRoutes";
import appointmentRoutes from "./routes/appointmentRoutes";
import errorMiddleware from "./middleware/errorMiddleware";

const app = express();

app.use(cors());
app.use(express.json());

app.get("/", (req, res) => {
    res.send("Appointment Booking API is running!");
});

app.use("/api/auth", authRoutes);
app.use("/api/appointments", appointmentRoutes);

app.use(errorMiddleware);

export default app;