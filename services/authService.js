const jwt = require("jsonwebtoken");
const { store } = require("../task/data");

function login({ email }) {
  if (!email) {
    const error = new Error("email is required");
    error.statusCode = 400;
    throw error;
  }

  const user = store.users.find((u) => u.email === email);
  if (!user) {
    const error = new Error("Invalid credentials");
    error.statusCode = 401;
    throw error;
  }

  const token = jwt.sign(
    { id: user.id, email: user.email },
    process.env.JWT_SECRET,
    { expiresIn: "24h" }
  );

  return {
    token,
    user: { id: user.id, name: user.name, email: user.email },
  };
}

module.exports = { login };