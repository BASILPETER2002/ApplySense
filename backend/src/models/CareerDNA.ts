import mongoose, { Document, Schema } from 'mongoose';

export interface ICareerDNA extends Document {
  userId: mongoose.Types.ObjectId;
  skillVector: number[]; // represents overall aggregated skill profile
  confidenceScore: number;
  momentumIndex: number;
  cognitiveScores?: {
    risk_appetite?: number;
    systems_thinking?: number;
    execution_bias?: number;
    innovation_drive?: number;
  };
  riskIndex?: number;
  growthVelocity?: number;
  automationExposure?: number;
  historicalSnapshots: Array<{
    date: Date;
    riskIndex: number;
    growthVelocity: number;
    alignmentScore: number;
  }>;
  marketReferenceVersion?: string;
  timestamp: Date;
}

const CareerDNASchema: Schema = new Schema({
  userId: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true },
  skillVector: { type: [Number], required: true },
  confidenceScore: { type: Number, default: 0 },
  momentumIndex: { type: Number, default: 0 },
  cognitiveScores: {
    risk_appetite: { type: Number },
    systems_thinking: { type: Number },
    execution_bias: { type: Number },
    innovation_drive: { type: Number }
  },
  riskIndex: { type: Number },
  growthVelocity: { type: Number },
  automationExposure: { type: Number },
  historicalSnapshots: [{
    date: { type: Date },
    riskIndex: { type: Number },
    growthVelocity: { type: Number },
    alignmentScore: { type: Number }
  }],
  marketReferenceVersion: { type: String },
  timestamp: { type: Date, default: Date.now }
});

export const CareerDNA = mongoose.model<ICareerDNA>('CareerDNA', CareerDNASchema);
