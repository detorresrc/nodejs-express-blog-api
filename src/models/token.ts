/**
 * @copyright 2025 detorresrc
 * @license Apache-2.0
*/

/**
 * Node modules
*/
import { Schema, model, Types } from "mongoose";

interface IToken {
  token: string;
  userId: Types.ObjectId,
  type: 'refresh' | 'access'
}

const tokenSchema = new Schema<IToken>({
  token: {
    type: String,
    required: [true, 'Token is required']
  },
  userId: {
    type: Schema.Types.ObjectId,
    required: [true, 'UserID is required']
  },
  type: {
    type: String,
    enum: {
      values: ['refresh', 'access']
    },
    default: 'refresh'
  }
}, { timestamps: true });

export default model<IToken>('Token', tokenSchema);