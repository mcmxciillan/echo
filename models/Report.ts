import mongoose from 'mongoose';

export interface IReport extends mongoose.Document {
  reporter: mongoose.Schema.Types.ObjectId;
  target: mongoose.Schema.Types.ObjectId;
  targetType: 'Post' | 'User' | 'Comment';
  reason: 'Harassment' | 'PHI' | 'Unprofessional' | 'Spam' | 'Other';
  description?: string;
  status: 'Pending' | 'Resolved' | 'Dismissed';
  createdAt: Date;
}

const ReportSchema = new mongoose.Schema<IReport>({
  reporter: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'User',
    required: true,
  },
  target: {
    type: mongoose.Schema.Types.ObjectId,
    required: true, // Can ref Post or User, so strict ref might be tricky unless using dynamic ref
    refPath: 'targetType',
  },
  targetType: {
    type: String,
    enum: ['Post', 'User', 'Comment'],
    required: true,
  },
  reason: {
    type: String,
    enum: ['Harassment', 'PHI', 'Unprofessional', 'Spam', 'Other'],
    required: true,
  },
  description: {
    type: String,
    maxlength: 500,
  },
  status: {
    type: String,
    enum: ['Pending', 'Resolved', 'Dismissed'],
    default: 'Pending',
  },
  createdAt: {
    type: Date,
    default: Date.now,
  },
});

export default mongoose.models.Report || mongoose.model<IReport>('Report', ReportSchema);
