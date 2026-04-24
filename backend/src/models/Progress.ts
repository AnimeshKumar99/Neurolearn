import mongoose, { Schema, Document } from 'mongoose';

export interface IProgress extends Document {
  userId: mongoose.Types.ObjectId;
  topic: string;
  masteryLevel: number; // 0 to 100
  quizzesTaken: number;
  lastStudied: Date;
}

const ProgressSchema: Schema = new Schema({
  userId: { type: Schema.Types.ObjectId, ref: 'User', required: true },
  topic: { type: String, required: true },
  masteryLevel: { type: Number, default: 0, min: 0, max: 100 },
  quizzesTaken: { type: Number, default: 0 },
  lastStudied: { type: Date, default: Date.now }
}, { timestamps: true });

export default mongoose.model<IProgress>('Progress', ProgressSchema);
