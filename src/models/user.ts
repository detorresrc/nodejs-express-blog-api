/**
 * @copyright 2025 detorresrc
 * @license Apache-2.0
*/

/**
 * Node modules
*/
import { Schema, model } from "mongoose";
import bcrypt from 'bcrypt';

/**
 * Custom modules
*/

export interface IUser {
  username: string;
  email: string;
  password: string;
  role: 'admin' | 'user';
  firstName?: string;
  lastName?: string;
  socialLinks?: {
    website?: string;
    facebook?: string;
    instagram?: string;
    x?: string;
    youtube?: string;
    linkIn?: string;
  };
}

/**
 * User Schema
*/
const userSchema = new Schema<IUser>(
  {
    username: {
      type: String,
      required: [true, 'User is required'],
      maxLength: [20, 'Username must be less than 20 characters'],
      unique: [true, 'Username must be unique']
    },
    email: {
      type: String,
      required: [true, 'Email is required'],
      unique: [true, 'Username must be unique'],
      maxLength: [50, 'Email must e less than 50 characters']
    },
    password: {
      type: String,
      required: [true, 'Password is required'],
      select: false
    },
    role: {
      type: String,
      required: [true, 'Role is required'],
      enum: {
        values: ['admin', 'user'],
        message: '{VALUE} is not supported'
      },
      default: 'user'
    },
    firstName: {
      type: String,
      maxLength: [50, 'Firstname must be less than 50 characters']
    },
    lastName: {
      type: String,
      maxLength: [50, 'Lastname must be less than 50 characters']
    },
    socialLinks: {
      website: {
        type: String,
        maxLength: [100, 'Website address must be less than 100 characters']
      },
      facebook: {
        type: String,
        maxLength: [100, 'Facebook address must be less than 100 characters']
      },
      instagram: {
        type: String,
        maxLength: [100, 'Instagram address must be less than 100 characters']
      },
      x: {
        type: String,
        maxLength: [100, 'X address must be less than 100 characters']
      },
      youtube: {
        type: String,
        maxLength: [100, 'Youtube address must be less than 100 characters']
      },
      linkIn: {
        type: String,
        maxLength: [100, 'LinkIn address must be less than 100 characters']
      },
    }
  },
  {
    timestamps: true
  }
);

userSchema.pre('save', async function (next) {
  if (!this.isModified('password')) {
    next();
    return;
  }

  // Hash the password
  this.password = await bcrypt.hash(this.password, 10);
  next();
});

export default model<IUser>('User', userSchema);