const EventService = require("../services/eventService");

exports.createEvent = async (req, res) => {
  try {
    const event = await EventService.createEvent(req.body);
    res.status(201).json(event);
  } catch (err) {
    res.status(400).json({ error: err.message });
  }
};

exports.getEvents = async (req, res) => {
  try {
    const events = await EventService.getEvents();
    res.json(events);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

exports.registerAttendee = async (req, res) => {
  try {
    const { name, email } = req.body;
    const attendee = await EventService.registerAttendee(
      req.params.eventId,
      name,
      email
    );
    res.status(201).json(attendee);
  } catch (err) {
    res.status(400).json({ error: err.message });
  }
};

exports.getAttendees = async (req, res) => {
  try {
    const { page = 1, limit = 10 } = req.query;
    const attendees = await EventService.getAttendees(
      req.params.eventId,
      parseInt(page),
      parseInt(limit)
    );
    res.json(attendees);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};
