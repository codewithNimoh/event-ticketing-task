const { store, getNextId } = require("../task/data");

class EventService {
  static getAll() {
    return store.events;
  }

  static getById(id) {
    const event = store.events.find((e) => Number(e.id) === Number(id));
    if (!event) {
      const error = new Error("Event not found");
      error.statusCode = 404;
      throw error;
    }
    return event;
  }

  static create({ title, venue, date, price, capacity }) {
    if (!title || !venue || !date || price === undefined || capacity === undefined) {
      const error = new Error("title, venue, date, price, and capacity are required");
      error.statusCode = 400;
      throw error;
    }
    const newEvent = {
      id: getNextId(store.events),
      title,
      venue,
      date,
      price: Number(price),
      capacity: Number(capacity),
    };
    store.events.push(newEvent);
    return newEvent;
  }

  static update(id, { title, venue, date, price, capacity }) {
    const index = store.events.findIndex((e) => Number(e.id) === Number(id));
    if (index === -1) {
      const error = new Error("Event not found");
      error.statusCode = 404;
      throw error;
    }
    if (!title || !venue || !date || price === undefined || capacity === undefined) {
      const error = new Error("title, venue, date, price, and capacity are required");
      error.statusCode = 400;
      throw error;
    }
    const updatedEvent = {
      id: store.events[index].id,
      title,
      venue,
      date,
      price: Number(price),
      capacity: Number(capacity),
    };
    store.events[index] = updatedEvent;
    return updatedEvent;
  }

  static delete(id) {
    const index = store.events.findIndex((e) => Number(e.id) === Number(id));
    if (index === -1) {
      const error = new Error("Event not found");
      error.statusCode = 404;
      throw error;
    }
    const [deleted] = store.events.splice(index, 1);
    return deleted;
  }
}

module.exports = EventService;