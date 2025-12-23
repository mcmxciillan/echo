import mongoose, { Schema, Document, Model } from 'mongoose';

export interface IReferral extends Document {
  referrer: mongoose.Types.ObjectId;
  recipient: mongoose.Types.ObjectId;
  clientInitials: string;
  age: number;
  gender: string;
  presentingProblem: string;
  insurance: string;
  status: 'Pending' | 'Accepted' | 'Waitlisted' | 'Declined';
  createdAt: Date;
  updatedAt: Date;
}

const ReferralSchema: Schema<IReferral> = new Schema({
  referrer: {
    type: Schema.Types.ObjectId,
    ref: 'User',
    required: true,
  },
  recipient: {
    type: Schema.Types.ObjectId,
    ref: 'User',
    required: true,
  },
  clientInitials: {
    type: String,
    required: true,
    uppercase: true,
    trim: true,
  },
  age: {
    type: Number,
    required: true,
    min: 0,
    max: 120,
  },
  gender: {
    type: String,
    required: true,
  },
  presentingProblem: {
    type: String,
    required: true,
  },
  insurance: {
    type: String,
    required: true,
  },
  status: {
    type: String,
    enum: ['Pending', 'Accepted', 'Waitlisted', 'Declined'],
    default: 'Pending',
  },
}, { 
  timestamps: true,
});

// Prevent duplicate active referrals for same client to same provider? Maybe later.

let Referral: Model<IReferral>;

try {
  Referral = mongoose.model<IReferral>('Referral');
} catch {
  Referral = mongoose.model<IReferral>('Referral', ReferralSchema);
}

export default Referral;
