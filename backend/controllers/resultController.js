const Result = require("../models/Result");

// ─── Public ───────────────────────────────────────────────────────────────────

/**
 * GET /api/results/public/:roll
 * No auth — used by the public Home page search bar.
 */
const getPublicResults = async (req, res) => {
  try {
    const query = { rollNumber: req.params.roll };
    if (req.query.semester) query.semester = req.query.semester;
    const data = await Result.find(query);
    res.json(data);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

// ─── Student ──────────────────────────────────────────────────────────────────

/**
 * GET /api/results/my   (requires studentAuth)
 * Returns results for the authenticated student only (roll from JWT).
 */
const getMyResults = async (req, res) => {
  try {
    const query = { rollNumber: req.student.rollNumber };
    if (req.query.semester) query.semester = req.query.semester;
    const data = await Result.find(query);
    res.json(data);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

// ─── Admin ────────────────────────────────────────────────────────────────────

/**
 * POST /api/results/add   (requires adminAuth)
 * Add a new result record.
 */
const addResult = async (req, res) => {
  try {
    const result = await Result.create({ ...req.body, marks: Number(req.body.marks) });
    res.status(201).json(result);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

/**
 * GET /api/results/:roll   (requires adminAuth)
 * Fetch all results for a given roll number (admin view).
 */
const getResultsByRoll = async (req, res) => {
  try {
    const query = { rollNumber: req.params.roll };
    if (req.query.semester) query.semester = req.query.semester;
    const data = await Result.find(query);
    res.json(data);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

/**
 * PUT /api/results/edit/:id   (requires adminAuth)
 * Update an existing result by its MongoDB id.
 */
const editResult = async (req, res) => {
  try {
    const updated = await Result.findByIdAndUpdate(
      req.params.id,
      { ...req.body, marks: Number(req.body.marks) },
      { returnDocument: "after" }
    );
    if (!updated) return res.status(404).json({ error: "Result not found." });
    res.json(updated);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

/**
 * DELETE /api/results/delete/:id   (requires adminAuth)
 * Permanently delete a result record.
 */
const deleteResult = async (req, res) => {
  try {
    const deleted = await Result.findByIdAndDelete(req.params.id);
    if (!deleted) return res.status(404).json({ error: "Result not found." });
    res.json({ message: "Result deleted successfully." });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

module.exports = { getPublicResults, getMyResults, addResult, getResultsByRoll, editResult, deleteResult };
