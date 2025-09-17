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
import User, { IUser } from '@/models/user'

/**
 * Types
*/
import type { Request, Response } from "express";
import type { Document } from 'mongoose';

const patchUser = (req: Request, user: Document & IUser) => {
  const {
    username,
    email,
    password,
    role,
    firstName,
    lastName,
    socialLinks
  } = req.body;

  const {
    website,
    facebook,
    instagram,
    x,
    youtube,
    linkIn
  } = socialLinks || {};

  if (username)
    user.username = username;

  if (email)
    user.email = email;

  if (password)
    user.password = password;

  if (role)
    user.role = role;

  if (firstName)
    user.firstName = firstName;

  if (lastName)
    user.lastName = lastName;

  if (socialLinks) {
    if (!user.socialLinks)
      user.socialLinks = {};

    if (website) user.socialLinks.website = website;
    if (facebook) user.socialLinks.facebook = facebook;
    if (instagram) user.socialLinks.instagram = instagram;
    if (x) user.socialLinks.x = x;
    if (youtube) user.socialLinks.youtube = youtube;
    if (linkIn) user.socialLinks.linkIn = linkIn;
  }
}

const updateCurrentUser = async (req: Request, res: Response): Promise<void> => {
  const { userId } = req;


  try {
    const user = await User.findById(userId)
      .select('+password -__v')
      .exec();

    if (!user) {
      notFound(res, 'User not found!');
      return;
    }

    patchUser(req, user);
    await user.save();

    jsonOk(res, {
      user
    });
  } catch (error) {
    serverError(res)

    logger.error('Error while getting current user', error);
  }
}

export default updateCurrentUser;