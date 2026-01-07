import mongoose, { Schema, Document } from "mongoose";

/**
 * Interface representing a User document in MongoDB
 */
export interface IUser extends Document {
  email: string;
  password: string;
  dateOfBirth: Date;
  age: number;
}

/**
 * User Schema
 */
const UserSchema: Schema = new Schema(
  {
    email: {
      type: String,
      required: true,
      unique: true,
      lowercase: true
    },

    password: {
      type: String,
      required: true
    },

    dateOfBirth: {
      type: Date,
      required: true
    },

    age: {
      type: Number,
      required: true
    }
  },
  {
    timestamps: true
  }
);

/**
 * User Model
 */
const User = mongoose.model<IUser>("User", UserSchema);

export default User;
