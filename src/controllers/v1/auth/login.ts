/**
 * @copyright 2025 detorresrc
 * @license Apache-2.0
*/

/**
 * Node modules
*/
import bcrypt from "bcrypt";

/**
 * Custom modules
*/
import { logger } from "@/lib/winston";
import config from "@/config"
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

type LoginPayload = {
  usernameOrEmail: string,
  password: string
};

const login = async (req: Request, res: Response): Promise<void> => {
  const { usernameOrEmail, password } = req.body as LoginPayload;

  try {
    const user = await User.findOne(
      {
        $or: [
          { username: usernameOrEmail },
          { email: usernameOrEmail }
        ]
      }
    )
      .lean() // Key optimization method that returns plain JavaScript objects instead of Mongoose documents
      .select('+password')
      .exec();
    if (!user) {
      res.status(401).json({
        code: 'AuthenticationError',
        message: 'Username or password is invalid'
      });
      return;
    }

    if (!(await bcrypt.compare(password, user.password))) {
      res.status(401).json({
        code: 'AuthenticationError',
        message: 'Username or password is invalid'
      });
      return;
    }

    const accessToken = generateAccessToken(user._id);
    const refreshToken = generateRefreshToken(user._id);

    await Token.create({
      token: refreshToken,
      userId: user._id,
      type: 'refresh'
    });

    res.cookie('refreshToken', refreshToken, { httpOnly: true, secure: config.NODE_ENV === 'production', sameSite: 'strict' });

    res.status(200).json({
      user: {
        id: user._id,
        username: user.username,
        email: user.email,
        role: user.role,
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

    logger.error('Error during user login', error);
  }
}

export default login;