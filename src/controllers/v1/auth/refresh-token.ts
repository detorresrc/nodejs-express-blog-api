/**
 * @copyright 2025 detorresrc
 * @license Apache-2.0
*/

/**
 * Types
*/
import type { Request, Response } from "express";

/**
 * Custom modules
*/
import { logger } from "@/lib/winston";
import Token from "@/models/token";
import { generateAccessToken, verifyRefreshToken } from "@/lib/jwt";
import { JsonWebTokenError, TokenExpiredError } from "jsonwebtoken";

const refreshToken = async (req: Request, res: Response) => {
  const refreshToken = req.cookies.refreshToken as string;

  try {
    const token = await Token.exists({ token: refreshToken });

    if (!token) {
      res.status(401).json({
        code: 'AuthenticationError',
        message: 'Invalid refresh token',
      });
      return;
    }

    // Verify refresh token
    const jwtPayload = verifyRefreshToken(refreshToken);

    const accessToken = generateAccessToken(jwtPayload.userId);

    res.status(200).json({
      accessToken
    });
  } catch (error) {
    if (error instanceof TokenExpiredError) {
      res.status(401).json({
        code: 'AuthenticationError',
        message: 'Refresh token expired, please login again.'
      });
      return;
    } else if (error instanceof JsonWebTokenError) {
      res.status(401).json({
        code: 'AuthenticationError',
        message: 'Invalid refresh token.'
      });
      return;
    }

    res.status(500).json({
      code: 'ServerError',
      message: 'Internal server error.',
      error: error
    });

    logger.error('Error during refresh token', error);
  }
}

export default refreshToken;