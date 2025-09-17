/**
 * @copyright 2025 detorresrc
 * @license Apache-2.0
*/

/**
 * Custom modules
*/
import { logger } from "@/lib/winston";
import config from "@/config"
import { generateUsername } from "@/utils";
import { generateAccessToken, generateRefreshToken } from "@/lib/jwt";

/**
 * Models
*/
import User from '@/models/user'
import Token from "@/models/token";

/**
 * Types
*/
import type { Request, Response } from "express";
import type { IUser } from "@/models/user";

type UserData = Pick<IUser, 'email' | 'password' | 'role'>;

const register = async (req: Request, res: Response): Promise<void> => {
  const { email, password, role } = req.body as UserData;
  try {
    const username = generateUsername();

    const newUser = await User.create({
      email,
      username,
      password,
      role
    });

    const accessToken = generateAccessToken(newUser._id);
    const refreshToken = generateRefreshToken(newUser._id);

    await Token.create({
      token: refreshToken,
      userId: newUser._id,
      type: 'refresh'
    });

    res.cookie('refreshToken', refreshToken, { httpOnly: true, secure: config.NODE_ENV === 'production', sameSite: 'strict' });

    res.status(201).json({
      user: {
        id: newUser._id,
        username: newUser.username,
        email: newUser.email,
        role: newUser.role,
        accessToken,
        refreshToken
      }
    });
  } catch (error) {
    res.status(500).json({
      code: 'ServerError',
      message: 'Internal server error.',
      error: error
    });

    logger.error('Error during user registration', error);
  }
}

export default register;