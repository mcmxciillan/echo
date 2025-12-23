import mongoose from 'mongoose';

export interface ICEU extends mongoose.Document {
  user: mongoose.Schema.Types.ObjectId;
  title: string;
  provider: string;
  hours: number;
  dateCompleted: Date;
  certificateUrl?: string;
  createdAt: Date;
}

const CEUSchema = new mongoose.Schema<ICEU>({
  user: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true },
  title: { type: String, required: true },
  provider: { type: String, required: true },
  hours: { type: Number, required: true },
  dateCompleted: { type: Date, required: true },
  certificateUrl: { type: String },
  createdAt: { type: Date, default: Date.now },
});

export default mongoose.models.CEU || mongoose.model<ICEU>('CEU', CEUSchema);
