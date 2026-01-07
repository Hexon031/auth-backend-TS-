import { Router, Request, Response } from "express";
import authMiddleware from "../middleware/auth.middleware";
import User from "../models/User";

const router = Router();

/**
 * GET USER PROFILE
 * GET /api/profile
 */
router.get("/", authMiddleware, async (req: Request, res: Response) => {
  try {
    // Get userId from token
    const userId = (req as any).user.userId;

    // Find user in database
    const user = await User.findById(userId).select(
      "email dateOfBirth age"
    );

    if (!user) {
      return res.status(404).json({
        message: "User not found"
      });
    }

    // Return profile details
    return res.status(200).json({
      email: user.email,
      dateOfBirth: user.dateOfBirth,
      age: user.age
    });

  } catch (error) {
    return res.status(500).json({
      message: "Server error"
    });
  }
});

export default router;
