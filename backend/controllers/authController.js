const jwt    = require("jsonwebtoken");
const bcrypt = require("bcryptjs");
const Admin   = require("../models/Admin");
const Student = require("../models/Student");

const JWT_SECRET = process.env.JWT_SECRET || "secret";

// ─── Admin ────────────────────────────────────────────────────────────────────

/**
 * POST /api/auth/register
 * Register a new admin account (username + email + password).
 */
const adminRegister = async (req, res) => {
  try {
    // Only allow ONE admin account to exist
    const adminCount = await Admin.countDocuments();
    if (adminCount > 0)
      return res.status(403).json({ message: "Admin account already exists. Only one admin is allowed." });

    const { username, email, password } = req.body;

    if (!username?.trim() || !email?.trim() || !password?.trim())
      return res.status(400).json({ message: "Username, email and password are required." });

    const hashed = await bcrypt.hash(password, 10);
    await Admin.create({ username: username.trim(), email: email.trim(), password: hashed });

    res.status(201).json({ message: "Admin account created." });
  } catch {
    res.status(500).json({ message: "Server error during registration." });
  }
};

/**
 * POST /api/auth/login
 * Admin login — returns a signed JWT carrying username.
 */
const adminLogin = async (req, res) => {
  try {
    const { username, password } = req.body;

    if (!username?.trim() || !password?.trim())
      return res.status(400).json({ message: "Username and password are required." });

    const admin = await Admin.findOne({ username: username.trim() });
    if (!admin)
      return res.status(404).json({ message: "Admin account not found." });

    const valid = await bcrypt.compare(password, admin.password);
    if (!valid)
      return res.status(401).json({ message: "Incorrect password." });

    const token = jwt.sign(
      { id: admin._id, role: "admin", username: admin.username },
      JWT_SECRET,
      { expiresIn: "8h" }
    );
    res.json({ token, username: admin.username });
  } catch {
    res.status(500).json({ message: "Server error during login." });
  }
};

// ─── Student ──────────────────────────────────────────────────────────────────

const NAME_REGEX = /^[A-Za-z\s'\-]+$/;

/**
 * POST /api/auth/student/register
 * Register a new student (firstName, lastName, username, email, password).
 * The student chooses their own password.
 */
const studentRegister = async (req, res) => {
  try {
    const { firstName, lastName, username, email, password } = req.body;

    if (!firstName || !lastName || !username || !email || !password)
      return res.status(400).json({ message: "All fields are required." });

    if (!NAME_REGEX.test(firstName.trim()))
      return res.status(400).json({ message: "First name must contain only letters (no numbers or special characters)." });
    if (!NAME_REGEX.test(lastName.trim()))
      return res.status(400).json({ message: "Last name must contain only letters (no numbers or special characters)." });

    if (password.length < 6)
      return res.status(400).json({ message: "Password must be at least 6 characters long." });

    const existing = await Student.findOne({ $or: [{ username }, { email }] });
    if (existing)
      return res.status(409).json({ message: "Username or email already registered." });

    // Auto-generate roll number: SS2411011 + zero-padded 2-digit sequence
    const count = await Student.countDocuments();
    const rollNumber = `SS2411011${String(count + 1).padStart(2, "0")}`;

    const hashed = await bcrypt.hash(password, 10);

    await Student.create({
      rollNumber,
      firstName: firstName.trim(),
      lastName:  lastName.trim(),
      username:  username.trim(),
      email,
      password:  hashed,
    });

    res.status(201).json({
      message: "Registered successfully.",
      rollNumber,
      username: username.trim(),
    });
  } catch {
    res.status(500).json({ message: "Server error during registration." });
  }
};

/**
 * POST /api/auth/student/login
 * Student login by username + password — returns a signed JWT.
 */
const studentLogin = async (req, res) => {
  try {
    const { username, password } = req.body;

    if (!username || !password)
      return res.status(400).json({ message: "Username and password are required." });

    const student = await Student.findOne({ username: username.trim() });
    if (!student)
      return res.status(404).json({ message: "Username not found. Please register first." });

    const valid = await bcrypt.compare(password, student.password);
    if (!valid)
      return res.status(401).json({ message: "Incorrect password." });

    const token = jwt.sign(
      { id: student._id, username: student.username, rollNumber: student.rollNumber, email: student.email },
      JWT_SECRET,
      { expiresIn: "7d" }
    );
    res.json({ token, username: student.username, rollNumber: student.rollNumber, email: student.email });
  } catch {
    res.status(500).json({ message: "Server error during login." });
  }
};

module.exports = { adminRegister, adminLogin, studentRegister, studentLogin };
