/**
 * @copyright 2025 detorresrc
 * @license Apache-2.0
*/

/**
 * Node modules
*/
import { Router } from 'express';

/***
 * Middlewares
 */
import authenticate from '@/middleware/authenticate';
import authorize from '@/middleware/authorize';
import validationError from '@/middleware/validationError';

/**
 * Controller
*/
import getCurrentUser from '@/controllers/v1/user/get-current-user';
import updateCurrentUser from "@/controllers/v1/user/update-current-user";
import { updateCurrentUserMiddleware } from '@/middleware/validator/user';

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

export default router;