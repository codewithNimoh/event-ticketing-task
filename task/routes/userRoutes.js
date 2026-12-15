const express = require("express");
const router = express.Router();
const {
  getAllUsers,
  getUserById,
  createUser,
  updateUser,
  deleteUser,
} = require("../controllers/userController");
const { authenticateToken } = require("../../middleware/authMiddleware");
const { login } = require("../../services/authService");

// Public: login and receive a JWT token
router.post("/login", (req, res, next) => {
  try {
    const { email } = req.body;
    const result = login({ email });
    return res.status(200).json({
      message: "Login successful",
      ...result,
    });
  } catch (err) {
    next(err);
  }
});

// Public: read routes
router.get("/", getAllUsers);
router.get("/:id", getUserById);

// Protected: write routes require authentication
router.post("/", authenticateToken, createUser);
router.put("/:id", authenticateToken, updateUser);
router.delete("/:id", authenticateToken, deleteUser);

module.exports = router;