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
import { jsonOk } from "@/lib/responses";

/***
 * Custom modules
 */
import config from "@/config";

/**
 * Types
*/
import type { Request, Response } from "express";


const getAllUsers = async (req: Request, res: Response): Promise<void> => {
  try {
    const limit = parseInt(req.query.limit as string || config.DEFAULT_RES_LIMIT);
    const page = parseInt(req.query.page as string || "1");
    const totalRecords = await User.countDocuments();
    const totalPage = Math.ceil(totalRecords / limit);

    const users = await User.find()
      .select('-__v')
      .limit(limit)
      .skip((page - 1) * limit)
      .lean()
      .exec();

    jsonOk(res, {
      users,
      limit,
      page,
      totalRecords,
      totalPage,
      isFirstPage: (page == 0 || page == 1),
      isLastPage: (totalPage == page),
      hasNextPage: (page < totalPage),
      hasPrevPage: (page > 1)
    });
  } catch (error) {
    serverError(res)

    logger.error('Error while getting all user', error);
  }
};

export default getAllUsers;