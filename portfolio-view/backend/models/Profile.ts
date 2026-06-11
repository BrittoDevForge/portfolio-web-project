import mongoose, { Document, Schema } from 'mongoose';

export interface IProfile extends Document {
  name: string;
  role: string;
  bio: string;
  currentBuilding?: string;
  location?: string;
  openToWork?: boolean;
  email: string;
  github: string;
  linkedin: string;
  resume?: string;
}

const ProfileSchema: Schema = new Schema({
  name: { type: String, required: true },
  role: { type: String, required: true },
  bio: { type: String, required: true },
  currentBuilding: { type: String },
  location: { type: String },
  openToWork: { type: Boolean, default: true },
  email: { type: String, required: true },
  github: { type: String, required: true },
  linkedin: { type: String, required: true },
  resume: { type: String }
});

export default mongoose.model<IProfile>('Profile', ProfileSchema, 'admin');
