/**
 * @copyright 2025 detorresrc
 * @license Apache-2.0
*/

/**
 * Custom modules
*/
import { logger } from "@/lib/winston";
import { serverError, notFound, jsonOk } from "@/lib/responses";

/**
 * Models
*/
import User from '@/models/user'

/**
 * Types
*/
import type { Request, Response } from "express";


const getUserById = async (req: Request, res: Response): Promise<void> => {
  try {
    const { userId } = req.params;

    const user = await User.findById(userId)
      .select('-__v')
      .lean()
      .exec();

    if (!user) {
      notFound(res, 'User not found!');
      return;
    }

    jsonOk(res, {
      user
    });
  } catch (error) {
    serverError(res)

    logger.error('Error while getting current user', error);
  }
}

export default getUserById;