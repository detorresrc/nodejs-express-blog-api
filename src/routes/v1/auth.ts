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

/***
 * Middlewares
 */
import validationError from '@/middleware/validationError';
import { loginValidatorMiddleware, registerValidatorMiddleware } from '@/middleware/validator';
import login from '@/controllers/v1/auth/login';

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

export default router;