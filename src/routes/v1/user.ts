/**
 * @copyright 2025 detorresrc
 * @license Apache-2.0
*/

/**
 * Node modules
*/
import { Router } from 'express';
import { param, query } from 'express-validator';

/***
 * Middlewares
 */
import authenticate from '@/middleware/authenticate';
import authorize from '@/middleware/authorize';
import validationError from '@/middleware/validationError';
import { updateCurrentUserMiddleware } from '@/middleware/validator/user';

/**
 * Controller
*/
import getCurrentUser from '@/controllers/v1/user/get-current-user';
import updateCurrentUser from "@/controllers/v1/user/update-current-user";
import deleteCurrentUser from '@/controllers/v1/user/delete-current-user';
import getAllUsers from '@/controllers/v1/user/get-all-users';
import getUserById from '@/controllers/v1/user/get-user-by-id';

const router = Router();

router.get(
  "/current",
  authenticate,
  authorize(['admin', 'user']),
  getCurrentUser
);

router.put(
  "/current",
  authenticate,
  authorize(['admin', 'user']),
  ...updateCurrentUserMiddleware,
  validationError,
  updateCurrentUser
);

router.delete(
  "/current",
  authenticate,
  authorize(['admin', 'user']),
  deleteCurrentUser
);

router.get(
  "/",
  authenticate,
  authorize(['admin']),
  query('limit')
    .optional()
    .isInt({ min: 1, max: 50 })
    .withMessage('Limit must be between 1 to 50'),
  query('page')
    .optional()
    .isInt({ min: 1 })
    .withMessage('Page must be greater than or equal to 1'),
  validationError,
  getAllUsers
);

router.get(
  "/:userId",
  authenticate,
  authorize(['admin']),
  param('userId')
    .notEmpty()
    .isMongoId()
    .withMessage('Invalid User ID'),
  validationError,
  getUserById
);

export default router;