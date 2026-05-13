const bcrypt  = require("bcryptjs");
const Student = require("../models/Student");
const Result  = require("../models/Result");

/**
 * GET /api/students
 * List all registered students (no passwords). Supports ?search= query.
 */
const getAllStudents = async (req, res) => {
  try {
    const { search = "" } = req.query;
    const query = search
      ? { $or: [
          { rollNumber: new RegExp(search, "i") },
          { username:   new RegExp(search, "i") },
          { email:      new RegExp(search, "i") },
        ]}
      : {};
    const students = await Student.find(query).select("-password").sort({ rollNumber: 1 });
    res.json(students);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

/**
 * GET /api/students/:username
 * Fetch a single student by their username.
 */
const getStudentByUsername = async (req, res) => {
  try {
    const student = await Student.findOne({ username: req.params.username }).select("-password");
    if (!student) return res.status(404).json({ error: "Student not found." });
    res.json(student);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

/**
 * PUT /api/students/:id
 * Update a student's rollNumber, username, email, or password (admin only).
 * When rollNumber changes, also update all linked Result records so that
 * Manage Results can still find them under the new roll number.
 */
const updateStudent = async (req, res) => {
  try {
    const { rollNumber, username, email, password } = req.body;

    // Fetch old student data so we can detect a rollNumber change
    const oldStudent = await Student.findById(req.params.id);
    if (!oldStudent) return res.status(404).json({ error: "Student not found." });

    const update = {};
    if (rollNumber) update.rollNumber = rollNumber.trim();
    if (username)   update.username   = username;
    if (email)      update.email      = email;
    if (password)   update.password   = await bcrypt.hash(password, 10);

    const updated = await Student.findByIdAndUpdate(req.params.id, update, { returnDocument: "after" }).select("-password");

    // If roll number changed, cascade the update to all Result records
    const newRoll = (rollNumber || "").trim();
    const oldRoll = oldStudent.rollNumber || "";
    if (newRoll && newRoll !== oldRoll) {
      await Result.updateMany(
        { rollNumber: oldRoll },
        { $set: { rollNumber: newRoll } }
      );
    }

    res.json(updated);
  } catch (err) {
    if (err.code === 11000)
      return res.status(409).json({ error: "Username or email already exists." });
    res.status(500).json({ error: err.message });
  }
};

/**
 * DELETE /api/students/:id
 * Permanently remove a student account.
 */
const deleteStudent = async (req, res) => {
  try {
    const deleted = await Student.findByIdAndDelete(req.params.id);
    if (!deleted) return res.status(404).json({ error: "Student not found." });
    res.json({ message: "Student deleted successfully." });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

module.exports = { getAllStudents, getStudentByUsername, updateStudent, deleteStudent };
