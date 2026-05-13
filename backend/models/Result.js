const mongoose = require("mongoose");

const resultSchema = new mongoose.Schema({
  rollNumber: String,
  name: String,
  subject: String,
  marks: Number,
  grade: String,
  semester: String,
});

module.exports = mongoose.model("Result", resultSchema);