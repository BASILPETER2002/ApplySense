import mongoose, { Document, Schema } from 'mongoose';

export interface IUser extends Document {
  email: string;
  hashedPassword?: string;
  createdAt: Date;
}

const UserSchema: Schema = new Schema({
  email: { type: String, required: true, unique: true },
  hashedPassword: { type: String },
  createdAt: { type: Date, default: Date.now }
});

export const User = mongoose.model<IUser>('User', UserSchema);
