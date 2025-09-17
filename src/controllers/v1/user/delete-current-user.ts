/**
 * @copyright 2025 detorresrc
 * @license Apache-2.0
*/

/**
 * Custom modules
*/
import { logger } from "@/lib/winston";
import { serverError } from "@/lib/responses";

/**
 * Models
*/
import User from '@/models/user'
import Token from "@/models/token";

/**
 * Types
*/
import type { Request, Response } from "express";

const deleteCurrentUser = async (req: Request, res: Response): Promise<void> => {
  const { userId } = req;

  try {
    await User.deleteOne({
      _id: userId
    });

    await Token.deleteMany({
      userId
    });

    res.status(204).send();
  } catch (error) {
    serverError(res)

    logger.error('Error while deleting current user', error);
  }
};

export default deleteCurrentUser;