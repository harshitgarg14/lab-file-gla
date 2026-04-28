const mongoose = require('mongoose');
const studentSchema = new mongoose.Schema({
  name:   { type: String, required: true, trim: true },
  email:  { type: String, required: true, unique: true },
  course: { type: String, default: 'General' },
  grade:  { type: String },
  active: { type: Boolean, default: true }
}, { timestamps: true });
module.exports = mongoose.model('Student', studentSchema);
