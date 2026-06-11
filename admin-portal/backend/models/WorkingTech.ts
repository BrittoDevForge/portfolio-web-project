import mongoose, { Document, Schema } from 'mongoose';

export interface IWorkingTech extends Document {
  name: string;
  category: 'Backend' | 'Android' | 'Data & Tools';
  iconName: string;
  color: string;
  order: number;
}

const WorkingTechSchema: Schema = new Schema({
  name: { type: String, required: true },
  category: { type: String, enum: ['Backend', 'Android', 'Data & Tools'], required: true },
  iconName: { type: String, required: true },
  color: { type: String, required: true },
  order: { type: Number, default: 0 },
}, {
  collection: 'workingtech'
});

export default mongoose.model<IWorkingTech>('WorkingTech', WorkingTechSchema);
