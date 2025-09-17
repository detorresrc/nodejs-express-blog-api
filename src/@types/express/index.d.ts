/**
 * @copyright 2025 detorresrc
 * @license Apache-2.0
*/

/**
 * Node models
*/
import * as express from "express";

/**
 * Types
*/
import { Types } from "mongoose";

declare global {
  namespace Express {
    interface Request {
      userId?: Types.ObjectId
    }
  }
}