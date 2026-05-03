const User = require('./User');
const Student = require('./Student');
const Company = require('./Company');
const Internship = require('./Internship');
const Application = require('./Application');
const Interview = require('./Interview');
const Notification = require('./Notification');

// User associations
User.hasOne(Student, { foreignKey: 'userId', as: 'studentProfile' });
User.hasOne(Company, { foreignKey: 'userId', as: 'companyProfile' });
User.hasMany(Notification, { foreignKey: 'userId', as: 'notifications' });

Student.belongsTo(User, { foreignKey: 'userId', as: 'user' });
Company.belongsTo(User, { foreignKey: 'userId', as: 'user' });
Notification.belongsTo(User, { foreignKey: 'userId', as: 'user' });

// Internship associations
Company.hasMany(Internship, { foreignKey: 'companyId', as: 'internships' });
Internship.belongsTo(Company, { foreignKey: 'companyId', as: 'company' });

// Application associations
Internship.hasMany(Application, { foreignKey: 'internshipId', as: 'applications' });
Student.hasMany(Application, { foreignKey: 'studentId', as: 'applications' });
Application.belongsTo(Internship, { foreignKey: 'internshipId', as: 'internship' });
Application.belongsTo(Student, { foreignKey: 'studentId', as: 'student' });

// Interview associations
Application.hasOne(Interview, { foreignKey: 'applicationId', as: 'interview' });
Interview.belongsTo(Application, { foreignKey: 'applicationId', as: 'application' });

module.exports = { User, Student, Company, Internship, Application, Interview, Notification };
