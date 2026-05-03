const { DataTypes } = require('sequelize');
const { sequelize } = require('../config/database');

const Interview = sequelize.define('Interview', {
  id: { type: DataTypes.INTEGER, primaryKey: true, autoIncrement: true },
  applicationId: { type: DataTypes.INTEGER, allowNull: false, unique: true },
  scheduledAt: { type: DataTypes.DATE, allowNull: false },
  mode: { type: DataTypes.ENUM('online', 'offline'), allowNull: false },
  meetingLink: { type: DataTypes.STRING(500), allowNull: true },
  venue: { type: DataTypes.TEXT, allowNull: true },
  duration: { type: DataTypes.INTEGER, allowNull: true, comment: 'Duration in minutes' },
  notes: { type: DataTypes.TEXT, allowNull: true },
  status: { type: DataTypes.ENUM('scheduled', 'completed', 'cancelled', 'rescheduled'), defaultValue: 'scheduled' },
}, {
  tableName: 'interviews',
  indexes: [{ fields: ['applicationId'] }, { fields: ['scheduledAt'] }],
});

module.exports = Interview;
