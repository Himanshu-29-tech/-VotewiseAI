import mongoose from 'mongoose';

const faqSchema = new mongoose.Schema({
  question_en: { type: String, required: true },
  answer_en: { type: String, required: true },
  question_hi: { type: String, required: true },
  answer_hi: { type: String, required: true },
  category: { type: String, default: 'general' }
}, { timestamps: true });

export default mongoose.model('Faq', faqSchema);
