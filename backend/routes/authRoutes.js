const express = require("express");
const router  = express.Router();
const {
  adminRegister,
  adminLogin,
  studentRegister,
  studentLogin,
} = require("../controllers/authController");

// ─── Admin ────────────────────────────────────────────────────────────────────
router.post("/register",         adminRegister);
router.post("/login",            adminLogin);

// ─── Student ──────────────────────────────────────────────────────────────────
router.post("/student/register", studentRegister);
router.post("/student/login",    studentLogin);

module.exports = router;