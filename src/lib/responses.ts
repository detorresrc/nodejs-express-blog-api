/**
 * @copyright 2025 detorresrc
 * @license Apache-2.0
*/

/**
 * Types
 */

import type { Response } from "express";

export const serverError = (res: Response, message = 'Internal server error', code = 'ServerError') => {
  res.status(500).json({
    code, message
  });
}

export const notFound = (res: Response, message = 'Not found', code = 'NotFound') => {
  res.status(404).json({
    code, message
  });
}

export const forbidden = (res: Response, message = 'Access denied', code = 'AuthorizationError') => {
  res.status(403).json({
    code, message
  });
}

export const jsonOk = <T extends Record<string, any>>(res: Response, data: T) => {
  res.status(200).json(data);
}