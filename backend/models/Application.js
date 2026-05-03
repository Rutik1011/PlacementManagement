const { DataTypes } = require('sequelize');
const { sequelize } = require('../config/database');

const Application = sequelize.define('Application', {
  id: { type: DataTypes.INTEGER, primaryKey: true, autoIncrement: true },
  internshipId: { type: DataTypes.INTEGER, allowNull: false },
  studentId: { type: DataTypes.INTEGER, allowNull: false },
  coverLetter: { type: DataTypes.TEXT, allowNull: true },
  status: {
    type: DataTypes.ENUM('applied', 'shortlisted', 'interview_scheduled', 'selected', 'rejected', 'withdrawn'),
    defaultValue: 'applied',
  },
  appliedAt: { type: DataTypes.DATE, defaultValue: DataTypes.NOW },
  updatedStatusAt: { type: DataTypes.DATE, allowNull: true },
  companyRemark: { type: DataTypes.TEXT, allowNull: true },
}, {
  tableName: 'applications',
  indexes: [
    { fields: ['internshipId'] },
    { fields: ['studentId'] },
    { fields: ['status'] },
    { unique: true, fields: ['internshipId', 'studentId'] },
  ],
});

module.exports = Application;
