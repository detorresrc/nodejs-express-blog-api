/**
 * @copyright 2025 detorresrc
 * @license Apache-2.0
*/

/**
 * Node modules
*/
import { body } from "express-validator";

/***
 * Models
 */
import User from '@/models/user';

export const updateCurrentUserMiddleware = [
  body('username')
    .optional()
    .trim()
    .isLength({ max: 20 })
    .withMessage('Username must be less than and equal to 20 characters')
    .custom(async (value, { req }) => {
      const userId = req.userId || '';

      const userExists = await User.exists({
        username: value,
        _id: { $ne: userId }
      });
      if (userExists)
        throw new Error('Username is already taken');
    }),
  body('email')
    .optional()
    .trim()
    .isLength({ max: 50 })
    .withMessage('Email must be equal or less than 50')
    .isEmail()
    .withMessage('Invalid email address')
    .custom(async (value, { req }) => {
      const userId = req.userId || '';

      const userExists = await User.exists({
        email: value,
        _id: { $ne: userId }
      });
      if (userExists)
        throw new Error('User email is already taken');
    }),
  body('password')
    .optional()
    .isLength({ min: 8 })
    .withMessage('Password must be at least 8 characters long'),
  body('role')
    .optional()
    .isString()
    .withMessage('Role must be a string')
    .isIn(['admin', 'user'])
    .withMessage('Role must be either admin or user'),
  body('firstName')
    .optional()
    .isLength({ max: 50 })
    .withMessage('Firstname must be equal or less than 50 characters'),
  body('lastName')
    .optional()
    .isLength({ max: 50 })
    .withMessage('Lastname must be equal or less than 50 characters'),
  body('socialLinks')
    .optional()
    .isObject()
    .withMessage('Social links must be an object'),
  body('socialLinks.website')
    .optional()
    .trim()
    .isURL({ protocols: ['http', 'https'], require_protocol: true })
    .withMessage('Website must be a valid URL'),
  body('socialLinks.facebook')
    .optional()
    .trim()
    .isURL({ protocols: ['http', 'https'], require_protocol: true })
    .withMessage('Facebook must be a valid URL')
    .custom((value) => {
      if (value && !value.includes('facebook.com')) {
        throw new Error('Facebook URL must be from facebook.com domain');
      }
      return true;
    }),
  body('socialLinks.instagram')
    .optional()
    .trim()
    .isURL({ protocols: ['http', 'https'], require_protocol: true })
    .withMessage('Instagram must be a valid URL')
    .custom((value) => {
      if (value && !value.includes('instagram.com')) {
        throw new Error('Instagram URL must be from instagram.com domain');
      }
      return true;
    }),
  body('socialLinks.x')
    .optional()
    .trim()
    .isURL({ protocols: ['http', 'https'], require_protocol: true })
    .withMessage('X (Twitter) must be a valid URL')
    .custom((value) => {
      if (value && !(value.includes('x.com') || value.includes('twitter.com'))) {
        throw new Error('X URL must be from x.com or twitter.com domain');
      }
      return true;
    }),
  body('socialLinks.youtube')
    .optional()
    .trim()
    .isURL({ protocols: ['http', 'https'], require_protocol: true })
    .withMessage('YouTube must be a valid URL')
    .custom((value) => {
      if (value && !value.includes('youtube.com')) {
        throw new Error('YouTube URL must be from youtube.com domain');
      }
      return true;
    }),
  body('socialLinks.linkIn')
    .optional()
    .trim()
    .isURL({ protocols: ['http', 'https'], require_protocol: true })
    .withMessage('LinkedIn must be a valid URL')
    .custom((value) => {
      if (value && !value.includes('linkedin.com')) {
        throw new Error('LinkedIn URL must be from linkedin.com domain');
      }
      return true;
    }),
]