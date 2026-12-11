const { store, getNextId } = require("../data");

const ALLOWED_STATUSES = ["booked", "cancelled"];

function userExists(userId) {
  return store.users.some((u) => Number(u.id) === Number(userId));
}

function eventExists(eventId) {
  return store.events.some((e) => Number(e.id) === Number(eventId));
}

function getAllTickets(req, res) {
  return res.status(200).json(store.tickets);
}

function getTicketById(req, res) {
  const id = Number(req.params.id);
  const ticket = store.tickets.find((t) => Number(t.id) === id);

  if (!ticket) {
    return res.status(404).json({ error: "Ticket not found" });
  }

  return res.status(200).json(ticket);
}

function createTicket(req, res) {
  const { userId, eventId, quantity, status } = req.body;

  if (
    userId === undefined ||
    eventId === undefined ||
    quantity === undefined ||
    !status
  ) {
    return res.status(400).json({
      error: "userId, eventId, quantity, and status are required",
    });
  }

  if (Number(quantity) <= 0 || Number.isNaN(Number(quantity))) {
    return res.status(400).json({ error: "quantity must be a positive number" });
  }

  if (!ALLOWED_STATUSES.includes(status)) {
    return res.status(400).json({
      error: "status must be either 'booked' or 'cancelled'",
    });
  }

  if (!userExists(userId)) {
    return res.status(400).json({ error: "Referenced userId does not exist" });
  }

  if (!eventExists(eventId)) {
    return res.status(400).json({ error: "Referenced eventId does not exist" });
  }

  const newTicket = {
    id: getNextId(store.tickets),
    userId: Number(userId),
    eventId: Number(eventId),
    quantity: Number(quantity),
    status,
  };

  store.tickets.push(newTicket);
  return res.status(201).json(newTicket);
}

function updateTicket(req, res) {
  const id = Number(req.params.id);
  const index = store.tickets.findIndex((t) => Number(t.id) === id);

  if (index === -1) {
    return res.status(404).json({ error: "Ticket not found" });
  }

  const { userId, eventId, quantity, status } = req.body;

  if (
    userId === undefined ||
    eventId === undefined ||
    quantity === undefined ||
    !status
  ) {
    return res.status(400).json({
      error: "userId, eventId, quantity, and status are required",
    });
  }

  if (Number(quantity) <= 0 || Number.isNaN(Number(quantity))) {
    return res.status(400).json({ error: "quantity must be a positive number" });
  }

  if (!ALLOWED_STATUSES.includes(status)) {
    return res.status(400).json({
      error: "status must be either 'booked' or 'cancelled'",
    });
  }

  if (!userExists(userId)) {
    return res.status(400).json({ error: "Referenced userId does not exist" });
  }

  if (!eventExists(eventId)) {
    return res.status(400).json({ error: "Referenced eventId does not exist" });
  }

  const updatedTicket = {
    id: store.tickets[index].id,
    userId: Number(userId),
    eventId: Number(eventId),
    quantity: Number(quantity),
    status,
  };

  store.tickets[index] = updatedTicket;
  return res.status(200).json(updatedTicket);
}

function deleteTicket(req, res) {
  const id = Number(req.params.id);
  const index = store.tickets.findIndex((t) => Number(t.id) === id);

  if (index === -1) {
    return res.status(404).json({ error: "Ticket not found" });
  }

  const [deleted] = store.tickets.splice(index, 1);
  return res.status(200).json({ message: "Ticket deleted", ticket: deleted });
}

module.exports = {
  getAllTickets,
  getTicketById,
  createTicket,
  updateTicket,
  deleteTicket,
};