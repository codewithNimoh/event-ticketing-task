const TicketService = require("../../services/ticketService");

function getAllTickets(req, res, next) {
  try {
    const tickets = TicketService.getAll();
    return res.status(200).json(tickets);
  } catch (err) {
    next(err);
  }
}

function getTicketById(req, res, next) {
  try {
    const id = Number(req.params.id);
    const ticket = TicketService.getById(id);
    return res.status(200).json(ticket);
  } catch (err) {
    next(err);
  }
}

function createTicket(req, res, next) {
  try {
    const { userId, eventId, quantity, status } = req.body;
    const newTicket = TicketService.create({ userId, eventId, quantity, status });
    return res.status(201).json(newTicket);
  } catch (err) {
    next(err);
  }
}

function updateTicket(req, res, next) {
  try {
    const id = Number(req.params.id);
    const { userId, eventId, quantity, status } = req.body;
    const updatedTicket = TicketService.update(id, { userId, eventId, quantity, status });
    return res.status(200).json(updatedTicket);
  } catch (err) {
    next(err);
  }
}

function deleteTicket(req, res, next) {
  try {
    const id = Number(req.params.id);
    const deleted = TicketService.delete(id);
    return res.status(200).json({ message: "Ticket deleted", ticket: deleted });
  } catch (err) {
    next(err);
  }
}

module.exports = {
  getAllTickets,
  getTicketById,
  createTicket,
  updateTicket,
  deleteTicket,
};