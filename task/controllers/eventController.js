const { store, getNextId } = require("../data/store");

function getAllEvents(req, res) {
  return res.status(200).json(store.events);
}

function getEventById(req, res) {
  const id = Number(req.params.id);
  const event = store.events.find((e) => Number(e.id) === id);

  if (!event) {
    return res.status(404).json({ error: "Event not found" });
  }

  return res.status(200).json(event);
}

function createEvent(req, res) {
  const { title, venue, date, price, capacity } = req.body;

  if (!title || !venue || !date || price === undefined || capacity === undefined) {
    return res.status(400).json({
      error: "title, venue, date, price, and capacity are required",
    });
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
  return res.status(201).json(newEvent);
}

function updateEvent(req, res) {
  const id = Number(req.params.id);
  const index = store.events.findIndex((e) => Number(e.id) === id);

  if (index === -1) {
    return res.status(404).json({ error: "Event not found" });
  }

  const { title, venue, date, price, capacity } = req.body;
  if (!title || !venue || !date || price === undefined || capacity === undefined) {
    return res.status(400).json({
      error: "title, venue, date, price, and capacity are required",
    });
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
  return res.status(200).json(updatedEvent);
}

function deleteEvent(req, res) {
  const id = Number(req.params.id);
  const index = store.events.findIndex((e) => Number(e.id) === id);

  if (index === -1) {
    return res.status(404).json({ error: "Event not found" });
  }

  const [deleted] = store.events.splice(index, 1);
  return res.status(200).json({ message: "Event deleted", event: deleted });
}

module.exports = {
  getAllEvents,
  getEventById,
  createEvent,
  updateEvent,
  deleteEvent,
};