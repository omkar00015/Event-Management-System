const { DataTypes } = require("sequelize");
const sequelize = require("../db");
const Event = require("./Event");

const Attendee = sequelize.define("Attendee", {
  name: { type: DataTypes.STRING, allowNull: false },
  email: { type: DataTypes.STRING, allowNull: false },
});

Event.hasMany(Attendee, { foreignKey: "eventId", onDelete: "CASCADE" });
Attendee.belongsTo(Event, { foreignKey: "eventId" });

module.exports = Attendee;
