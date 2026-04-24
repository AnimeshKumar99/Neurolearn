import mongoose, { Schema, Document } from 'mongoose';

export interface INote extends Document {
  userId: mongoose.Types.ObjectId;
  title: string;
  originalText: string;
  summary: string;
  topics: string[];
}

const NoteSchema: Schema = new Schema({
  userId: { type: Schema.Types.ObjectId, ref: 'User', required: true },
  title: { type: String, required: true },
  originalText: { type: String },
  summary: { type: String, required: true },
  topics: [{ type: String }]
}, { timestamps: true });

export default mongoose.model<INote>('Note', NoteSchema);
