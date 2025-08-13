import mongoose, { Schema, Document } from "mongoose";

interface IContent extends Document {
  title: string;
  description?: string;
  url?: string;
}

const ContentSchema: Schema = new Schema({
  title: { type: String, required: true },
  description: { type: String },
  url: { type: String },
});

export default mongoose.model<IContent>("Content", ContentSchema);
