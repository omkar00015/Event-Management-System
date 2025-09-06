const express = require("express");
const { body } = require("express-validator");
const router = express.Router();
const eventController = require("../controllers/eventController");

/**
 * @swagger
 * components:
 *   schemas:
 *     Event:
 *       type: object
 *       required:
 *         - name
 *         - location
 *         - start_time
 *         - end_time
 *         - max_capacity
 *       properties:
 *         id:
 *           type: integer
 *         name:
 *           type: string
 *         location:
 *           type: string
 *         start_time:
 *           type: string
 *           format: date-time
 *         end_time:
 *           type: string
 *           format: date-time
 *         max_capacity:
 *           type: integer
 *     Attendee:
 *       type: object
 *       required:
 *         - name
 *         - email
 *       properties:
 *         id:
 *           type: integer
 *         name:
 *           type: string
 *         email:
 *           type: string
 */

/**
 * @swagger
 * /events:
 *   post:
 *     summary: Create a new event
 *     tags: [Events]
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             $ref: '#/components/schemas/Event'
 *     responses:
 *       201:
 *         description: Event created successfully
 *       400:
 *         description: Invalid input
 */
router.post(
  "/",
  [
    body("name").notEmpty(),
    body("location").notEmpty(),
    body("start_time").isISO8601(),
    body("end_time").isISO8601(),
    body("max_capacity").isInt({ min: 1 }),
  ],
  eventController.createEvent
);

/**
 * @swagger
 * /events:
 *   get:
 *     summary: Get all upcoming events
 *     tags: [Events]
 *     responses:
 *       200:
 *         description: List of events
 */
router.get("/", eventController.getEvents);

/**
 * @swagger
 * /events/{eventId}/register:
 *   post:
 *     summary: Register an attendee for an event
 *     tags: [Attendees]
 *     parameters:
 *       - in: path
 *         name: eventId
 *         schema:
 *           type: integer
 *         required: true
 *         description: ID of the event
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             $ref: '#/components/schemas/Attendee'
 *     responses:
 *       201:
 *         description: Attendee registered
 *       400:
 *         description: Error (duplicate or full event)
 */
router.post(
  "/:eventId/register",
  [body("name").notEmpty(), body("email").isEmail()],
  eventController.registerAttendee
);

/**
 * @swagger
 * /events/{eventId}/attendees:
 *   get:
 *     summary: Get attendees for an event
 *     tags: [Attendees]
 *     parameters:
 *       - in: path
 *         name: eventId
 *         schema:
 *           type: integer
 *         required: true
 *         description: Event ID
 *       - in: query
 *         name: page
 *         schema:
 *           type: integer
 *         description: Page number
 *       - in: query
 *         name: limit
 *         schema:
 *           type: integer
 *         description: Page size
 *     responses:
 *       200:
 *         description: List of attendees
 */
router.get("/:eventId/attendees", eventController.getAttendees);

module.exports = router;
