const jwt = require("jsonwebtoken");

/**
 * Middleware: verifies a student JWT and ensures the requested roll number
 * matches the one encoded in the token — students can only read their own data.
 */
function studentAuth(req, res, next) {
  const auth = req.headers.authorization;
  if (!auth || !auth.startsWith("Bearer "))
    return res.status(401).json({ message: "No token provided." });

  try {
    const decoded = jwt.verify(auth.split(" ")[1], "secret");
    req.student = decoded; // { id, username, email }
    next();
  } catch {
    return res.status(401).json({ message: "Invalid or expired token." });
  }
}

/**
 * Middleware: after studentAuth, confirm the :roll param matches token roll.
 */
function ownRollOnly(req, res, next) {
  if (req.params.roll !== req.student.rollNumber)
    return res.status(403).json({ message: "Access denied. You can only view your own results." });
  next();
}

module.exports = { studentAuth, ownRollOnly };
