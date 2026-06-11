import mongoose, { Document, Schema } from 'mongoose';

export interface IProject extends Document {
  title: string;
  description: string;
  technologies: string[];
  githubLink: string;
  demoLink?: string;
  imageUrl?: string;
  featured: boolean;
  status: 'planned' | 'ongoing' | 'finished';
  createdAt: Date;
}

const ProjectSchema: Schema = new Schema({
  title: { type: String, required: true },
  description: { type: String, required: true },
  technologies: [{ type: String }],
  githubLink: { type: String, required: true },
  demoLink: { type: String },
  imageUrl: { type: String },
  featured: { type: Boolean, default: false },
  status: { type: String, enum: ['planned', 'ongoing', 'finished'], default: 'finished' },
  createdAt: { type: Date, default: Date.now }
});

export default mongoose.model<IProject>('Project', ProjectSchema);
