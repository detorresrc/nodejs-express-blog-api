/**
 * @copyright 2025 detorresrc
 * @license Apache-2.0
*/

/**
 * Node Modules
*/

/**
 * Types
*/
import type { Request, Response, NextFunction } from "express";

/**
 * Custom modules
*/
import { logger } from "@/lib/winston";
import { serverError, notFound, forbidden } from "@/lib/responses";

/**
 * Model
*/
import User from "@/models/user"


export type AuthRole = 'admin' | 'user';

const authorize = (roles: AuthRole[]) => {
  return async (req: Request, res: Response, next: NextFunction) => {
    const { userId } = req;

    try {
      const user = await User.findById(userId)
        .select('role')
        .exec();

      if (!user) {
        notFound(res, "User not found!");
        return;
      }

      if (!roles.includes(user.role)) {
        forbidden(res, 'Access denied, insufficient permissions');
        return
      }

      return next();
    } catch (error) {
      serverError(res)

      logger.error('Error while authorizing user', error);
    }
  }
}

export default authorize;