/**
 * @copyright 2025 detorresrc
 * @license Apache-2.0
*/

/**
 * Node modules
*/
import { Router } from 'express';
import { body } from "express-validator";

/***
 * Controllers
 */
import register from '@/controllers/v1/auth/register';

/***
 * Middlewares
 */
import validationError from '@/middleware/validationError';

/***
 * Models
 */
import User from '@/models/user';

const router = Router();

router.post(
  "/register",
  body('email')
    .trim()
    .notEmpty()
    .withMessage('Email is required')
    .isLength({ max: 50 })
    .withMessage('Email must be equal or less than 50')
    .isEmail()
    .withMessage('Invalid email address')
    .custom(async (value) => {
      const userExists = await User.exists({ email: value });
      if (userExists)
        throw new Error('User email is already taken');
    }),
  body('password')
    .notEmpty()
    .withMessage('Password is required')
    .isLength({ min: 8 })
    .withMessage('Password must be at least 8 characters long'),
  body('role')
    .optional()
    .isString()
    .withMessage('Role must be a string')
    .isIn(['admin', 'user'])
    .withMessage('Role must be either admin or user'),
  validationError,
  register);

export default router;