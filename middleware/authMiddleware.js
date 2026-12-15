const jwt = require("jsonwebtoken");

/**
 * Authentication middleware.
 * Verifies the JWT token sent in the Authorization header as: Bearer <token>
 * On success, attaches the decoded user payload to req.user and calls next().
 * On failure, returns 401 (missing token) or 403 (invalid/expired token).
 */
function authenticateToken(req, res, next) {
  const authHeader = req.headers["authorization"];
  const token = authHeader && authHeader.split(" ")[1]; // Expect "Bearer <token>"

  if (!token) {
    return res.status(401).json({ error: "Access token required. Please log in." });
  }

  jwt.verify(token, process.env.JWT_SECRET, (err, user) => {
    if (err) {
      if (err.name === "TokenExpiredError") {
        return res.status(403).json({ error: "Token expired. Please log in again." });
      }
      return res.status(403).json({ error: "Invalid or expired token." });
    }
    req.user = user;
    next();
  });
}

module.exports = { authenticateToken };