require('dotenv').config();
const { connectDB } = require('../config/database');
const { User, Student, Company, Internship } = require('../models');
const bcrypt = require('bcryptjs');

const seed = async () => {
  await connectDB();
  console.log('Seeding database...');

  // Admin
  const admin = await User.create({
    name: 'Admin User',
    email: 'admin@sipms.com',
    password: await bcrypt.hash('Admin@123', 12),
    role: 'admin',
  });

  // Students
  const student1User = await User.create({
    name: 'Rahul Sharma',
    email: 'rahul@student.com',
    password: await bcrypt.hash('Student@123', 12),
    role: 'student',
  });
  await Student.create({
    userId: student1User.id,
    phone: '9876543210',
    college: 'IIT Mumbai',
    branch: 'Computer Science',
    year: 3,
    cgpa: 8.5,
    skills: 'React, Node.js, Python, MySQL',
    bio: 'Passionate developer looking for internship opportunities.',
    profileComplete: true,
    resumePath: 'uploads/resumes/sample-resume.pdf',
  });

  const student2User = await User.create({
    name: 'Priya Patel',
    email: 'priya@student.com',
    password: await bcrypt.hash('Student@123', 12),
    role: 'student',
  });
  await Student.create({
    userId: student2User.id,
    phone: '9876543211',
    college: 'NIT Surat',
    branch: 'Information Technology',
    year: 2,
    cgpa: 9.1,
    skills: 'Java, Spring Boot, AWS',
    profileComplete: false,
  });

  // Companies
  const comp1User = await User.create({
    name: 'TechCorp HR',
    email: 'hr@techcorp.com',
    password: await bcrypt.hash('Company@123', 12),
    role: 'company',
  });
  const company1 = await Company.create({
    userId: comp1User.id,
    companyName: 'TechCorp Solutions',
    description: 'Leading IT solutions company.',
    industry: 'Information Technology',
    website: 'https://techcorp.example.com',
    phone: '0221234567',
    city: 'Mumbai',
    state: 'Maharashtra',
    isVerified: true,
    verifiedAt: new Date(),
  });

  const comp2User = await User.create({
    name: 'InnoSoft HR',
    email: 'hr@innosoft.com',
    password: await bcrypt.hash('Company@123', 12),
    role: 'company',
  });
  const company2 = await Company.create({
    userId: comp2User.id,
    companyName: 'InnoSoft Labs',
    description: 'Innovative software lab.',
    industry: 'Software',
    website: 'https://innosoft.example.com',
    phone: '0801234567',
    city: 'Bangalore',
    state: 'Karnataka',
    isVerified: true,
    verifiedAt: new Date(),
  });

  // Internships
  await Internship.create({
    companyId: company1.id,
    title: 'Full Stack Developer Intern',
    description: 'Work on exciting React and Node.js projects. You will be part of the core engineering team building scalable web applications.',
    location: 'Mumbai, Maharashtra',
    type: 'hybrid',
    stipend: 15000,
    duration: '3 months',
    requiredSkills: 'React, Node.js, MySQL, REST APIs',
    openings: 3,
    lastDate: new Date(Date.now() + 30 * 24 * 60 * 60 * 1000),
    status: 'approved',
    approvedAt: new Date(),
  });

  await Internship.create({
    companyId: company1.id,
    title: 'Data Science Intern',
    description: 'Apply ML algorithms to real business data. Experience with Python and data visualization required.',
    location: 'Remote',
    type: 'remote',
    stipend: 12000,
    duration: '2 months',
    requiredSkills: 'Python, Pandas, scikit-learn, SQL',
    openings: 2,
    lastDate: new Date(Date.now() + 20 * 24 * 60 * 60 * 1000),
    status: 'approved',
    approvedAt: new Date(),
  });

  await Internship.create({
    companyId: company2.id,
    title: 'Mobile App Developer Intern',
    description: 'Build cross-platform mobile apps using React Native.',
    location: 'Bangalore, Karnataka',
    type: 'onsite',
    stipend: 18000,
    duration: '6 months',
    requiredSkills: 'React Native, JavaScript, Firebase',
    openings: 2,
    lastDate: new Date(Date.now() + 45 * 24 * 60 * 60 * 1000),
    status: 'approved',
    approvedAt: new Date(),
  });

  await Internship.create({
    companyId: company2.id,
    title: 'UI/UX Design Intern',
    description: 'Design beautiful user experiences for our product suite.',
    location: 'Bangalore, Karnataka',
    type: 'hybrid',
    stipend: 10000,
    duration: '3 months',
    requiredSkills: 'Figma, Adobe XD, User Research',
    openings: 1,
    lastDate: new Date(Date.now() + 15 * 24 * 60 * 60 * 1000),
    status: 'pending',
  });

  console.log('\n✅ Database seeded successfully!');
  console.log('\n📋 Test Credentials:');
  console.log('Admin:   admin@sipms.com    / Admin@123');
  console.log('Student: rahul@student.com  / Student@123');
  console.log('Student: priya@student.com  / Student@123');
  console.log('Company: hr@techcorp.com    / Company@123');
  console.log('Company: hr@innosoft.com    / Company@123\n');

  process.exit(0);
};

seed().catch((err) => { console.error(err); process.exit(1); });
