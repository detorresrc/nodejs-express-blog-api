/**
 * @copyright 2025 detorresrc
 * @license Apache-2.0
*/

/**
 * Node modules
*/
import { Router } from 'express';

/***
 * Controllers
 */
import register from '@/controllers/v1/auth/register';
import login from '@/controllers/v1/auth/login';
import refreshToken from "@/controllers/v1/auth/refresh-token";
import logout from "@/controllers/v1/auth/logout"

/***
 * Middlewares
 */
import validationError from '@/middleware/validationError';
import authenticate from '@/middleware/authenticate';
import { loginValidatorMiddleware, refreshTokenValidatorMiddleware, registerValidatorMiddleware } from '@/middleware/validator';


const router = Router();

router.post(
  "/register",
  ...registerValidatorMiddleware,
  validationError,
  register);

router.post(
  "/login",
  ...loginValidatorMiddleware,
  validationError,
  login
);

router.post(
  "/refresh-token",
  ...refreshTokenValidatorMiddleware,
  validationError,
  refreshToken
);

router.post(
  "/logout",
  authenticate,
  logout
)

export default router;