const jwt = require("jsonwebtoken");

/**
 * Generate a signed JWT for a user.
 * @param {Object} user - User object (at minimum { id, email })
 * @returns {String} signed JWT token
 */
function generateToken(user) {
  return jwt.sign(
    { id: user.id, email: user.email },
    process.env.JWT_SECRET,
    { expiresIn: "24h" }
  );
}

/**
 * Verify a JWT token and return the decoded payload.
 * @param {String} token
 * @returns {Object} decoded payload
 */
function verifyToken(token) {
  return jwt.verify(token, process.env.JWT_SECRET);
}

module.exports = { generateToken, verifyToken };