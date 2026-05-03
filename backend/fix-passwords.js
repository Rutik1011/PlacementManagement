require('dotenv').config();
const bcrypt = require('bcryptjs');
const { connectDB, sequelize } = require('./config/database');

const fixAdmin = async () => {
  await connectDB();

  const newPassword = 'Admin@123';
  const hash = await bcrypt.hash(newPassword, 12);

  const [rows] = await sequelize.query(
    `UPDATE users SET password = ? WHERE email = 'admin@sipms.com'`,
    { replacements: [hash] }
  );

  console.log('✅ Admin password reset successfully!');
  console.log('Email:    admin@sipms.com');
  console.log('Password: Admin@123');

  // Also reset student and company passwords
  const studentHash = await bcrypt.hash('Student@123', 12);
  const companyHash = await bcrypt.hash('Company@123', 12);

  await sequelize.query(
    `UPDATE users SET password = ? WHERE role = 'student'`,
    { replacements: [studentHash] }
  );
  await sequelize.query(
    `UPDATE users SET password = ? WHERE role = 'company'`,
    { replacements: [companyHash] }
  );

  console.log('✅ Student passwords reset to: Student@123');
  console.log('✅ Company passwords reset to: Company@123');

  // Show all users
  const [users] = await sequelize.query(
    `SELECT id, name, email, role FROM users`
  );
  console.log('\n📋 All users in database:');
  console.table(users);

  process.exit(0);
};

fixAdmin().catch((err) => {
  console.error('❌ Error:', err.message);
  process.exit(1);
});
