/**
 * @copyright 2025 detorresrc
 * @license Apache-2.0
*/

/**
 * Node Modules
*/
import { JsonWebTokenError, TokenExpiredError } from "jsonwebtoken";

/**
 * Types
*/
import type { Request, Response, NextFunction } from "express";
import type { Types } from "mongoose"

/**
 * Custom modules
*/
import { verifyAccessToken } from "@/lib/jwt";
import { logger } from "@/lib/winston";

const authenticate = (req: Request, res: Response, next: NextFunction) => {
  const authHeader = req.headers.authorization;

  try {
    if (!authHeader)
      throw new Error("Access denied");

    if (!authHeader?.startsWith("Bearer"))
      throw new Error("Access denied");
  } catch (error) {
    res.status(401).json({
      code: 'AuthenticationError',
      message: 'Access denied'
    });
    return;
  }

  const [_, token] = authHeader.split(" ")
  try {
    const jwtToken = verifyAccessToken(token);
    req.userId = jwtToken.userId;

    next();
  } catch (error) {
    if (error instanceof TokenExpiredError) {
      res.status(401).json({
        code: 'AuthenticationError',
        message: 'Access token expired, please login again.'
      });
      return;
    } else if (error instanceof JsonWebTokenError) {
      res.status(401).json({
        code: 'AuthenticationError',
        message: 'Invalid access token.'
      });
      return;
    }

    res.status(500).json({
      code: 'ServerError',
      message: 'Internal server error.',
      error: error
    });

    logger.error('Error during user logout', error);
  }
}

export default authenticate;