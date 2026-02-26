import mongoose, { Document, Schema } from 'mongoose';

export interface IMarketSnapshot extends Document {
  role: string;
  centroidVector: number[];
  avgSalary: number;
  skillFrequencyMap: Record<string, number>;
  automationRisk: number;
  growthRate: number;
  marketVersion: string;
  timestamp: Date;
}

const MarketSnapshotSchema: Schema = new Schema({
  role: { type: String, required: true, index: true },
  centroidVector: { type: [Number], required: true },
  avgSalary: { type: Number },
  skillFrequencyMap: { type: Object, default: {} }, // keys are skills, values are frequencies (0-1)
  automationRisk: { type: Number, default: 0 },
  growthRate: { type: Number, default: 0 },
  marketVersion: { type: String, default: '2026-Q1' },
  timestamp: { type: Date, default: Date.now }
});

export const MarketSnapshot = mongoose.model<IMarketSnapshot>('MarketSnapshot', MarketSnapshotSchema);
