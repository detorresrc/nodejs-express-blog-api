/**
 * @copyright 2025 detorresrc
 * @license Apache-2.0
*/

/**
 * Node modules
*/
import jwt, { JwtPayload } from "jsonwebtoken";

/**
 * Custom modules 
*/
import config from "@/config";

/**
 * Types 
*/
import { Types } from 'mongoose';

export interface AccessTokenClaims extends JwtPayload {
  userId: Types.ObjectId
}

export interface RefreshTokenClaims extends AccessTokenClaims { }

export const generateAccessToken = (userId: Types.ObjectId): string => {
  return jwt.sign(
    {
      userId
    },
    config.JWT_ACCESS_SECRET,
    {
      expiresIn: config.ACCESS_TOKEN_EXPIRY,
      subject: 'accessApi'
    }
  );
}

export const generateRefreshToken = (userId: Types.ObjectId): string => {
  return jwt.sign(
    {
      userId
    },
    config.JWT_REFRESH_SECRET,
    {
      expiresIn: config.REFRESH_TOKEN_EXPIRY,
      subject: 'refreshToken'
    }
  );
}

export const verifyAccessToken = (token: string) => {
  return jwt.verify(token, config.JWT_ACCESS_SECRET) as AccessTokenClaims;
}

export const verifyRefreshToken = (token: string) => {
  return jwt.verify(token, config.JWT_REFRESH_SECRET) as RefreshTokenClaims;
}