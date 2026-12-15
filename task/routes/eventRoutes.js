const express = require("express");
const router = express.Router();
const {
  getAllEvents,
  getEventById,
  createEvent,
  updateEvent,
  deleteEvent,
} = require("../controllers/eventController");
const { authenticateToken } = require("../../middleware/authMiddleware");

// Public: read routes
router.get("/", getAllEvents);
router.get("/:id", getEventById);

// Protected: write routes require authentication
router.post("/", authenticateToken, createEvent);
router.put("/:id", authenticateToken, updateEvent);
router.delete("/:id", authenticateToken, deleteEvent);

module.exports = router;