import mongoose from 'mongoose';

const bookSchema = new mongoose.Schema({
  title: { type: String, required: true },
  author: { type: String, required: true },
  description: { type: String },
  coverUrl: { type: String },
  genre: { type: String },
  publishedYear: { type: Number },
}, { timestamps: true });

export default mongoose.model('Book', bookSchema);
