const { DataTypes } = require('sequelize');
const { sequelize } = require('../config/database');

const Student = sequelize.define('Student', {
  id: { type: DataTypes.INTEGER, primaryKey: true, autoIncrement: true },
  userId: { type: DataTypes.INTEGER, allowNull: false, unique: true },
  phone: { type: DataTypes.STRING(20), allowNull: true },
  college: { type: DataTypes.STRING(200), allowNull: true },
  branch: { type: DataTypes.STRING(100), allowNull: true },
  year: { type: DataTypes.INTEGER, allowNull: true },
  cgpa: { type: DataTypes.DECIMAL(4, 2), allowNull: true },
  skills: { type: DataTypes.TEXT, allowNull: true },
  bio: { type: DataTypes.TEXT, allowNull: true },
  resumePath: { type: DataTypes.STRING(500), allowNull: true },
  certificates: { type: DataTypes.TEXT, allowNull: true, comment: 'JSON array of file paths' },
  linkedinUrl: { type: DataTypes.STRING(300), allowNull: true },
  githubUrl: { type: DataTypes.STRING(300), allowNull: true },
  profileComplete: { type: DataTypes.BOOLEAN, defaultValue: false },
}, {
  tableName: 'students',
  indexes: [{ fields: ['userId'] }],
});

module.exports = Student;
