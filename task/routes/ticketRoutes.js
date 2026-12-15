const express = require("express");
const router = express.Router();
const {
  getAllTickets,
  getTicketById,
  createTicket,
  updateTicket,
  deleteTicket,
} = require("../controllers/ticketController");
const { authenticateToken } = require("../../middleware/authMiddleware");

// Public: read routes
router.get("/", getAllTickets);
router.get("/:id", getTicketById);

// Protected: write routes require authentication
router.post("/", authenticateToken, createTicket);
router.put("/:id", authenticateToken, updateTicket);
router.delete("/:id", authenticateToken, deleteTicket);

module.exports = router;