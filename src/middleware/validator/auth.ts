/**
 * @copyright 2025 detorresrc
 * @license Apache-2.0
*/

/**
 * Node modules
*/
import { body, cookie } from "express-validator";

/***
 * Models
 */
import User from '@/models/user';

export const registerValidatorMiddleware = [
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
];

export const loginValidatorMiddleware = [
  body('usernameOrEmail')
    .trim()
    .notEmpty()
    .withMessage('Username or Email is required'),
  body('password')
    .notEmpty()
    .withMessage('Password is required')
];

export const refreshTokenValidatorMiddleware = [
  cookie('refreshToken')
    .notEmpty()
    .withMessage('Refresh token is required')
    .isJWT()
    .withMessage('Invalid refresh token')
]