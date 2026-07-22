import mongoose from 'mongoose';
import { Practitioner } from 'fhir/r4';
import { mapUserToPractitioner } from '@/lib/fhir-mapper';

export interface IUser extends mongoose.Document {
  npi: string;
  firstName: string;
  lastName: string;
  email: string;
  taxonomy: string;
  licenseState: string;
  verified: boolean;
  mfaEnabled?: boolean;
  mfaSecret?: string;
  magicLinkToken?: string;
  magicLinkExpires?: Date;
  password?: string;
  webAuthnCredentials?: {
      id: string;
      publicKey: Buffer;
      counter: number;
      transports?: string[];
  }[];
  currentChallenge?: string;
  ssoProvider?: string;
  role: 'Provider' | 'Admin';
  // Safety
  blockedUsers: mongoose.Schema.Types.ObjectId[];
  hiddenPosts: mongoose.Schema.Types.ObjectId[];
  // Wellness
  wellnessSettings?: {
      quietMode?: boolean;
      quietModeEnd?: Date;
  };
  wellnessLogs?: {
      date: Date;
      score: number;
      mood: string;
  }[];
  emailSettings?: {
      replies: boolean;
      messages: boolean;
  };
  // Public Profile
  bio?: string;
  specialties?: string[];
  insuranceAccepted?: string[];
  publicProfileEnabled?: boolean;
  slug?: string;
  stripeConnectId?: string;
  stripeConnectDetailsSubmitted?: boolean;
  toFHIR(): Practitioner;
}

const UserSchema = new mongoose.Schema<IUser>({
  npi: {
    type: String,
    required: [true, 'Please provide an NPI number'],
    unique: true,
    maxlength: [10, 'NPI cannot be more than 10 characters'],
  },
  password: { 
    type: String, 
    select: false, // Do not return password by default
  },
  mfaEnabled: {
    type: Boolean,
    default: false,
  },
  mfaSecret: {
    type: String,
    select: false,
  },
  magicLinkToken: {
    type: String,
    select: false,
  },
  magicLinkExpires: {
    type: Date,
    select: false,
  },
  firstName: {
    type: String,
    required: [true, 'Please provide a first name'],
  },
  lastName: {
    type: String,
    required: [true, 'Please provide a last name'],
  },
  email: {
    type: String,
    required: [true, 'Please provide an email'],
    unique: true,
  },
  taxonomy: {
    type: String,
    required: [true, 'Please provide a taxonomy'],
  },
  licenseState: {
    type: String,
    required: [true, 'Please provide a license state'],
  },
  verified: {
    type: Boolean,
    default: false,
  },
  webAuthnCredentials: {
    type: [{
        id: String,
        publicKey: Buffer, // Stored as Buffer for Mongo
        counter: Number,
        transports: [String],
    }],
    default: [],
  },
  currentChallenge: { type: String, select: false },
  ssoProvider: {
    type: String, // e.g., 'okta', 'azure-ad'
  },
  role: {
    type: String,
    enum: ['Provider', 'Admin'],
    default: 'Provider',
  },
  blockedUsers: [{ type: mongoose.Schema.Types.ObjectId, ref: 'User' }],
  hiddenPosts: [{ type: mongoose.Schema.Types.ObjectId, ref: 'Post' }],
  wellnessSettings: {
      quietMode: { type: Boolean, default: false },
      quietModeEnd: Date,
  },
  wellnessLogs: [{
      date: { type: Date, default: Date.now },
      score: Number,
      mood: String,
  }],
  stripeConnectId: { type: String },
  stripeConnectDetailsSubmitted: { type: Boolean, default: false },
});

UserSchema.methods.toFHIR = function() {
  return mapUserToPractitioner(this);
};

export default mongoose.models.User || mongoose.model<IUser>('User', UserSchema);
