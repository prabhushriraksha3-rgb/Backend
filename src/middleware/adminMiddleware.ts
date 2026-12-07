import { Response, NextFunction } from "express";
import { AuthRequest } from "./authMiddleware";
import User from "../models/user";

const adminMiddleware = async (
    req: AuthRequest,
    res: Response,
    next: NextFunction
) => {
    try {
        const user = await User.findById(req.user?.id);

        if (!user) {
            return res.status(404).json({
                message: "User not found"
            });
        }

        if (user.role !== "admin") {
            return res.status(403).json({
                message: "Access denied. Admin only."
            });
        }

        next();

    } catch (error) {
        return res.status(500).json({
            message: "Admin authentication failed"
        });
    }
};

export default adminMiddleware;