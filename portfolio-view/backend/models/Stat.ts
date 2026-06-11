import mongoose, { Document, Schema } from 'mongoose';

export interface IStat extends Document {
  target: number;
  suffix: string;
  label: string;
  sub: string;
  color: string;
  iconName: string;
  ring: boolean;
  order: number;
  createdAt: Date;
}

const StatSchema: Schema = new Schema({
  target: { type: Number, required: true },
  suffix: { type: String, default: '' },
  label: { type: String, required: true },
  sub: { type: String, required: true },
  color: { type: String, required: true },
  iconName: { type: String, required: true },
  ring: { type: Boolean, default: false },
  order: { type: Number, default: 0 },
  createdAt: { type: Date, default: Date.now }
});

export default mongoose.model<IStat>('Stat', StatSchema, 'states');
