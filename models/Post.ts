import mongoose from 'mongoose';
import { ClinicalImpression } from 'fhir/r4';
import { mapPostToClinicalImpression } from '@/lib/fhir-mapper';

export interface IPost extends mongoose.Document {
  content: string;
  author: mongoose.Schema.Types.ObjectId;
  group?: mongoose.Schema.Types.ObjectId;
  isAnonymous: boolean;
  vibes: Map<string, mongoose.Schema.Types.ObjectId[]>;
  type: 'Social' | 'Clinical';
  clinicalFields?: {
    ageRange: string;
    gender: string;
    presentingProblem: string;
    history: string;
  };
  tags: string[];
  createdAt: Date;
  toFHIR(): ClinicalImpression;
}

const PostSchema = new mongoose.Schema<IPost>({
  content: {
    type: String,
    required: [true, 'Post content cannot be empty'],
  },
  author: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'User',
    required: true,
  },
  group: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'Group',
  },
  isAnonymous: {
    type: Boolean,
    default: false,
  },
  vibes: {
    type: Map,
    of: [{ type: mongoose.Schema.Types.ObjectId, ref: 'User' }],
    default: {},
  },
  type: {
    type: String,
    enum: ['Social', 'Clinical'],
    default: 'Social',
  },
  clinicalFields: {
    ageRange: String,
    gender: String,
    presentingProblem: String,
    history: String,
  },
  tags: {
    type: [String],
    default: [],
  },
  createdAt: {
    type: Date,
    default: Date.now,
  },
});

PostSchema.methods.toFHIR = function() {
  return mapPostToClinicalImpression(this);
};

export default mongoose.models.Post || mongoose.model<IPost>('Post', PostSchema);
