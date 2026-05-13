const express = require("express");
const router  = express.Router();
const {
  getAllStudents,
  getStudentByUsername,
  updateStudent,
  deleteStudent,
} = require("../controllers/studentController");

// ─── CRUD ─────────────────────────────────────────────────────────────────────
router.get("/",          getAllStudents);
router.get("/:username", getStudentByUsername);
router.put("/:id",       updateStudent);
router.delete("/:id",    deleteStudent);

module.exports = router;
