const Event = require("../models/Event");
const Attendee = require("../models/Attendee");
const { Op } = require("sequelize");

class EventService {
  static async createEvent(data) {
    return await Event.create(data);
  }

  static async getEvents() {
    return await Event.findAll({
      where: { start_time: { [Op.gte]: new Date() } },
      order: [["start_time", "ASC"]],
    });
  }

  static async registerAttendee(eventId, name, email) {
    const event = await Event.findByPk(eventId, { include: Attendee });
    if (!event) throw new Error("Event not found");

    if (event.Attendees.length >= event.max_capacity) {
      throw new Error("Event is full");
    }

    const existing = await Attendee.findOne({ where: { eventId, email } });
    if (existing) throw new Error("Attendee already registered");

    return await Attendee.create({ name, email, eventId });
  }

  static async getAttendees(eventId, page = 1, limit = 10) {
    const offset = (page - 1) * limit;
    return await Attendee.findAndCountAll({
      where: { eventId },
      offset,
      limit,
      order: [["createdAt", "ASC"]],
    });
  }
}

module.exports = EventService;
