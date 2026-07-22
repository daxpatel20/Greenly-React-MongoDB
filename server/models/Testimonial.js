const mongoose = require('mongoose');

const testimonialSchema = new mongoose.Schema({
  user: { type: mongoose.Schema.Types.ObjectId, ref: 'User', default: null },
  name: { type: String, required: true, trim: true, maxlength: 60 },
  role: { type: String, required: true, trim: true, maxlength: 80 },
  message: { type: String, required: true, trim: true, minlength: 10, maxlength: 400 },
  rating: { type: Number, required: true, min: 1, max: 5, default: 5 },
  avatar: { type: String, trim: true, default: '' },
  approved: { type: Boolean, default: true }
}, { timestamps: true });

module.exports = mongoose.model('Testimonial', testimonialSchema);
