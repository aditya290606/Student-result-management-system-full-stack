const jwt = require("jsonwebtoken");

/**
 * Middleware: verifies an admin JWT (stored as "token" in localStorage on the frontend).
 * Rejects requests without a valid token with 401.
 */
function adminAuth(req, res, next) {
  const auth = req.headers.authorization;
  if (!auth || !auth.startsWith("Bearer "))
    return res.status(401).json({ message: "Admin authentication required." });

  try {
    const decoded = jwt.verify(auth.split(" ")[1], "secret");
    req.admin = decoded;
    next();
  } catch {
    return res.status(401).json({ message: "Invalid or expired admin token." });
  }
}

module.exports = { adminAuth };
