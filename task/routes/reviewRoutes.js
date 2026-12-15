const express = require("express");
const router = express.Router();
const {
  getAllReviews,
  getReviewById,
  createReview,
  updateReview,
  deleteReview,
} = require("../controllers/reviewController");
const { authenticateToken } = require("../../middleware/authMiddleware");

// Public: read routes
router.get("/", getAllReviews);
router.get("/:id", getReviewById);

// Protected: write routes require authentication
router.post("/", authenticateToken, createReview);
router.put("/:id", authenticateToken, updateReview);
router.delete("/:id", authenticateToken, deleteReview);

module.exports = router;