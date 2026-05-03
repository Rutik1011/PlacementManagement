const { DataTypes } = require('sequelize');
const { sequelize } = require('../config/database');

const Notification = sequelize.define('Notification', {
  id: { type: DataTypes.INTEGER, primaryKey: true, autoIncrement: true },
  userId: { type: DataTypes.INTEGER, allowNull: false },
  title: { type: DataTypes.STRING(200), allowNull: false },
  message: { type: DataTypes.TEXT, allowNull: false },
  type: {
    type: DataTypes.ENUM('internship_approved', 'internship_rejected', 'application_update', 'interview_scheduled', 'selection', 'rejection', 'general'),
    defaultValue: 'general',
  },
  isRead: { type: DataTypes.BOOLEAN, defaultValue: false },
  relatedId: { type: DataTypes.INTEGER, allowNull: true },
  relatedType: { type: DataTypes.STRING(50), allowNull: true },
}, {
  tableName: 'notifications',
  indexes: [{ fields: ['userId'] }, { fields: ['isRead'] }],
});

module.exports = Notification;
