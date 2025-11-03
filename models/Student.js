const mongoose = require('mongoose');

const studentSchema = new mongoose.Schema({
  studentId: { type: String, required: true, unique: true },
  fullName: { type: String, required: true },
  fatherName: { type: String },
  nicNumber: { type: String },
  dob: { type: Date },
  gender: { type: String },
  class: { type: String },
  phone: { type: String },
  email: { type: String },
  fee: { type: Number, default: 0 }
}, { timestamps: true });

module.exports = mongoose.model('Student', studentSchema);
