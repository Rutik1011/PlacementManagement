const { DataTypes } = require('sequelize');
const { sequelize } = require('../config/database');

const Internship = sequelize.define('Internship', {
  id: { type: DataTypes.INTEGER, primaryKey: true, autoIncrement: true },
  companyId: { type: DataTypes.INTEGER, allowNull: false },
  title: { type: DataTypes.STRING(200), allowNull: false },
  description: { type: DataTypes.TEXT, allowNull: false },
  location: { type: DataTypes.STRING(200), allowNull: false },
  type: { type: DataTypes.ENUM('onsite', 'remote', 'hybrid'), defaultValue: 'onsite' },
  stipend: { type: DataTypes.DECIMAL(10, 2), allowNull: true },
  duration: { type: DataTypes.STRING(100), allowNull: false, comment: 'e.g. 3 months' },
  requiredSkills: { type: DataTypes.TEXT, allowNull: true, comment: 'Comma separated' },
  openings: { type: DataTypes.INTEGER, defaultValue: 1 },
  lastDate: { type: DataTypes.DATEONLY, allowNull: false },
  status: { type: DataTypes.ENUM('pending', 'approved', 'rejected'), defaultValue: 'pending' },
  adminRemark: { type: DataTypes.TEXT, allowNull: true },
  approvedAt: { type: DataTypes.DATE, allowNull: true },
}, {
  tableName: 'internships',
  indexes: [
    { fields: ['companyId'] },
    { fields: ['status'] },
    { fields: ['lastDate'] },
  ],
});

module.exports = Internship;
