import mongoose from 'mongoose';

export interface IResource extends mongoose.Document {
  title: string;
  type: 'Worksheet' | 'Research' | 'Form' | 'Other';
  url: string;
  description: string;
  contributor: mongoose.Schema.Types.ObjectId;
  downloads: number;
  createdAt: Date;
}

const ResourceSchema = new mongoose.Schema<IResource>({
  title: { type: String, required: true },
  type: { 
    type: String, 
    enum: ['Worksheet', 'Research', 'Form', 'Other'],
    required: true 
  },
  url: { type: String, required: true },
  description: { type: String },
  contributor: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true },
  downloads: { type: Number, default: 0 },
  createdAt: { type: Date, default: Date.now },
});

export default mongoose.models.Resource || mongoose.model<IResource>('Resource', ResourceSchema);
