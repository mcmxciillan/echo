import mongoose from 'mongoose';

export interface IGroup extends mongoose.Document {
  name: string;
  description: string;
  creator: mongoose.Schema.Types.ObjectId;
  members: {
    user: mongoose.Schema.Types.ObjectId;
    role: 'Admin' | 'Member';
    joinedAt: Date;
  }[];
  joinRequests: mongoose.Schema.Types.ObjectId[];
  privacy: 'Public' | 'Private'; // Replaces boolean
  createdAt: Date;
}

const GroupSchema = new mongoose.Schema<IGroup>({
  name: {
    type: String,
    required: [true, 'Please provide a group name'],
    unique: true,
  },
  description: {
    type: String,
    required: [true, 'Please provide a description'],
  },
  creator: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'User',
    required: true,
  },
  members: [{
    user: { type: mongoose.Schema.Types.ObjectId, ref: 'User' },
    role: { type: String, enum: ['Admin', 'Member'], default: 'Member' },
    joinedAt: { type: Date, default: Date.now }
  }],
  joinRequests: [{
    type: mongoose.Schema.Types.ObjectId,
    ref: 'User'
  }],
  privacy: {
    type: String,
    enum: ['Public', 'Private'],
    default: 'Public',
  },
  createdAt: {
    type: Date,
    default: Date.now,
  },
});

export default mongoose.models.Group || mongoose.model<IGroup>('Group', GroupSchema);
