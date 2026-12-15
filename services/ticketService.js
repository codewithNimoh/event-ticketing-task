const { store, getNextId } = require("../task/data");

const ALLOWED_STATUSES = ["booked", "cancelled"];

class TicketService {
  static getAll() {
    return store.tickets;
  }

  static getById(id) {
    const ticket = store.tickets.find((t) => Number(t.id) === Number(id));
    if (!ticket) {
      const error = new Error("Ticket not found");
      error.statusCode = 404;
      throw error;
    }
    return ticket;
  }

  static create({ userId, eventId, quantity, status }) {
    if (
      userId === undefined ||
      eventId === undefined ||
      quantity === undefined ||
      !status
    ) {
      const error = new Error("userId, eventId, quantity, and status are required");
      error.statusCode = 400;
      throw error;
    }

    if (Number(quantity) <= 0 || Number.isNaN(Number(quantity))) {
      const error = new Error("quantity must be a positive number");
      error.statusCode = 400;
      throw error;
    }

    if (!ALLOWED_STATUSES.includes(status)) {
      const error = new Error("status must be either 'booked' or 'cancelled'");
      error.statusCode = 400;
      throw error;
    }

    const userExists = store.users.some((u) => Number(u.id) === Number(userId));
    if (!userExists) {
      const error = new Error("Referenced userId does not exist");
      error.statusCode = 400;
      throw error;
    }

    const eventExists = store.events.some((e) => Number(e.id) === Number(eventId));
    if (!eventExists) {
      const error = new Error("Referenced eventId does not exist");
      error.statusCode = 400;
      throw error;
    }

    const newTicket = {
      id: getNextId(store.tickets),
      userId: Number(userId),
      eventId: Number(eventId),
      quantity: Number(quantity),
      status,
    };

    store.tickets.push(newTicket);
    return newTicket;
  }

  static update(id, { userId, eventId, quantity, status }) {
    const index = store.tickets.findIndex((t) => Number(t.id) === Number(id));
    if (index === -1) {
      const error = new Error("Ticket not found");
      error.statusCode = 404;
      throw error;
    }

    if (
      userId === undefined ||
      eventId === undefined ||
      quantity === undefined ||
      !status
    ) {
      const error = new Error("userId, eventId, quantity, and status are required");
      error.statusCode = 400;
      throw error;
    }

    if (Number(quantity) <= 0 || Number.isNaN(Number(quantity))) {
      const error = new Error("quantity must be a positive number");
      error.statusCode = 400;
      throw error;
    }

    if (!ALLOWED_STATUSES.includes(status)) {
      const error = new Error("status must be either 'booked' or 'cancelled'");
      error.statusCode = 400;
      throw error;
    }

    const userExists = store.users.some((u) => Number(u.id) === Number(userId));
    if (!userExists) {
      const error = new Error("Referenced userId does not exist");
      error.statusCode = 400;
      throw error;
    }

    const eventExists = store.events.some((e) => Number(e.id) === Number(eventId));
    if (!eventExists) {
      const error = new Error("Referenced eventId does not exist");
      error.statusCode = 400;
      throw error;
    }

    const updatedTicket = {
      id: store.tickets[index].id,
      userId: Number(userId),
      eventId: Number(eventId),
      quantity: Number(quantity),
      status,
    };

    store.tickets[index] = updatedTicket;
    return updatedTicket;
  }

  static delete(id) {
    const index = store.tickets.findIndex((t) => Number(t.id) === Number(id));
    if (index === -1) {
      const error = new Error("Ticket not found");
      error.statusCode = 404;
      throw error;
    }
    const [deleted] = store.tickets.splice(index, 1);
    return deleted;
  }
}

module.exports = TicketService;