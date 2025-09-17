/**
 * @copyright 2025 detorresrc
 * @license Apache-2.0
*/

/**
 * Node modules
*/
import { Router } from "express";
const router = Router();

/**
 * Types
*/
import type { Request, Response } from "express";

/**
 * Custom modules
*/

/**
 * Routes
*/
import authRoutes from "@/routes/v1/auth"
import userRoutes from "@/routes/v1/user"

/**
 * Root route
*/
router.get('/', (req: Request, res: Response) => {
  return res.status(200).json({
    message: "API is live",
    status: 'ok',
    version: '1.0.0',
    docs: 'http://nodejs-express-blog-api.rommeldetorres.com',
    timestamp: new Date().toISOString()
  });
});

router.use('/auth', authRoutes);
router.use('/user', userRoutes);

export default router;