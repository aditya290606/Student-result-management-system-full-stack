const express = require("express");
const router  = express.Router();
const { studentAuth } = require("../middleware/studentAuth");
const { adminAuth }   = require("../middleware/adminAuth");
const {
  getPublicResults,
  getMyResults,
  addResult,
  getResultsByRoll,
  editResult,
  deleteResult,
} = require("../controllers/resultController");

// ─── Public ───────────────────────────────────────────────────────────────────
router.get("/public/:roll",   getPublicResults);

// ─── Student ──────────────────────────────────────────────────────────────────
router.get("/my",             studentAuth, getMyResults);

// ─── Admin ────────────────────────────────────────────────────────────────────
router.post("/add",           adminAuth,   addResult);
router.get("/:roll",          adminAuth,   getResultsByRoll);
router.put("/edit/:id",       adminAuth,   editResult);
router.delete("/delete/:id",  adminAuth,   deleteResult);

module.exports = router;