const mongoose = require("mongoose");

const studentSchema = new mongoose.Schema({
  rollNumber: { type: String, unique: true, trim: true }, // auto-assigned on register
  firstName:  { type: String, required: true, trim: true },
  lastName:   { type: String, required: true, trim: true },
  username:   { type: String, required: true, unique: true, trim: true },
  email:      { type: String, required: true, unique: true, trim: true },
  password:   { type: String, required: true },
}, { timestamps: true });

module.exports = mongoose.model("Student", studentSchema);
