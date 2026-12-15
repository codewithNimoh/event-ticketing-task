const EventService = require("../../services/eventService");

function getAllEvents(req, res, next) {
  try {
    const events = EventService.getAll();
    return res.status(200).json(events);
  } catch (err) {
    next(err);
  }
}

function getEventById(req, res, next) {
  try {
    const id = Number(req.params.id);
    const event = EventService.getById(id);
    return res.status(200).json(event);
  } catch (err) {
    next(err);
  }
}

function createEvent(req, res, next) {
  try {
    const { title, venue, date, price, capacity } = req.body;
    const newEvent = EventService.create({ title, venue, date, price, capacity });
    return res.status(201).json(newEvent);
  } catch (err) {
    next(err);
  }
}

function updateEvent(req, res, next) {
  try {
    const id = Number(req.params.id);
    const { title, venue, date, price, capacity } = req.body;
    const updatedEvent = EventService.update(id, { title, venue, date, price, capacity });
    return res.status(200).json(updatedEvent);
  } catch (err) {
    next(err);
  }
}

function deleteEvent(req, res, next) {
  try {
    const id = Number(req.params.id);
    const deleted = EventService.delete(id);
    return res.status(200).json({ message: "Event deleted", event: deleted });
  } catch (err) {
    next(err);
  }
}

module.exports = {
  getAllEvents,
  getEventById,
  createEvent,
  updateEvent,
  deleteEvent,
};