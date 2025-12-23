import mongoose from 'mongoose';

export interface ISupervisionLog extends mongoose.Document {
  supervisee: mongoose.Schema.Types.ObjectId;
  supervisor?: mongoose.Schema.Types.ObjectId;
  date: Date;
  hours: number;
  type: 'Direct' | 'Indirect';
  notes: string;
  status: 'Pending' | 'Signed';
  createdAt: Date;
}

const SupervisionLogSchema = new mongoose.Schema<ISupervisionLog>({
  supervisee: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true },
  supervisor: { type: mongoose.Schema.Types.ObjectId, ref: 'User' },
  date: { type: Date, required: true },
  hours: { type: Number, required: true },
  type: { 
    type: String, 
    enum: ['Direct', 'Indirect'],
    required: true 
  },
  notes: { type: String },
  status: { 
    type: String, 
    enum: ['Pending', 'Signed'],
    default: 'Pending' 
  },
  createdAt: { type: Date, default: Date.now },
});

export default mongoose.models.SupervisionLog || mongoose.model<ISupervisionLog>('SupervisionLog', SupervisionLogSchema);
