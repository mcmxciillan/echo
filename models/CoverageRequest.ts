import mongoose from 'mongoose';

export interface ICoverageRequest extends mongoose.Document {
  requester: mongoose.Schema.Types.ObjectId;
  startDate: Date;
  endDate: Date;
  state: string;
  clientCount: number;
  rate?: string;
  notes?: string;
  status: 'Open' | 'Filled' | 'Cancelled';
  createdAt: Date;
}

const CoverageRequestSchema = new mongoose.Schema<ICoverageRequest>({
  requester: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'User',
    required: true,
  },
  startDate: { type: Date, required: true },
  endDate: { type: Date, required: true },
  state: { type: String, required: true },
  clientCount: { type: Number, required: true },
  rate: { type: String },
  notes: { type: String },
  status: {
    type: String,
    enum: ['Open', 'Filled', 'Cancelled'],
    default: 'Open',
  },
  createdAt: { type: Date, default: Date.now },
});

export default mongoose.models.CoverageRequest || mongoose.model<ICoverageRequest>('CoverageRequest', CoverageRequestSchema);
