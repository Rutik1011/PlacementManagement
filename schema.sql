-- ============================================================
-- Smart Internship & Placement Management System (SIPMS)
-- MySQL Schema
-- ============================================================

CREATE DATABASE IF NOT EXISTS sipms_db CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;
USE sipms_db;

-- Users table
CREATE TABLE IF NOT EXISTS users (
  id INT AUTO_INCREMENT PRIMARY KEY,
  name VARCHAR(100) NOT NULL,
  email VARCHAR(150) NOT NULL UNIQUE,
  password VARCHAR(255) NOT NULL,
  role ENUM('admin', 'student', 'company') NOT NULL,
  isActive BOOLEAN DEFAULT TRUE,
  refreshToken TEXT,
  lastLogin DATETIME,
  createdAt DATETIME DEFAULT CURRENT_TIMESTAMP,
  updatedAt DATETIME DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
  INDEX idx_email (email),
  INDEX idx_role (role)
);

-- Students table
CREATE TABLE IF NOT EXISTS students (
  id INT AUTO_INCREMENT PRIMARY KEY,
  userId INT NOT NULL UNIQUE,
  phone VARCHAR(20),
  college VARCHAR(200),
  branch VARCHAR(100),
  year INT,
  cgpa DECIMAL(4,2),
  skills TEXT,
  bio TEXT,
  resumePath VARCHAR(500),
  certificates TEXT COMMENT 'JSON array of certificate paths',
  linkedinUrl VARCHAR(300),
  githubUrl VARCHAR(300),
  profileComplete BOOLEAN DEFAULT FALSE,
  createdAt DATETIME DEFAULT CURRENT_TIMESTAMP,
  updatedAt DATETIME DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
  CONSTRAINT fk_student_user FOREIGN KEY (userId) REFERENCES users(id) ON DELETE CASCADE,
  INDEX idx_student_userId (userId)
);

-- Companies table
CREATE TABLE IF NOT EXISTS companies (
  id INT AUTO_INCREMENT PRIMARY KEY,
  userId INT NOT NULL UNIQUE,
  companyName VARCHAR(200) NOT NULL,
  description TEXT,
  industry VARCHAR(100),
  website VARCHAR(300),
  phone VARCHAR(20),
  address TEXT,
  city VARCHAR(100),
  state VARCHAR(100),
  logoPath VARCHAR(500),
  isVerified BOOLEAN DEFAULT FALSE,
  verifiedAt DATETIME,
  createdAt DATETIME DEFAULT CURRENT_TIMESTAMP,
  updatedAt DATETIME DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
  CONSTRAINT fk_company_user FOREIGN KEY (userId) REFERENCES users(id) ON DELETE CASCADE,
  INDEX idx_company_userId (userId),
  INDEX idx_company_verified (isVerified)
);

-- Internships table
CREATE TABLE IF NOT EXISTS internships (
  id INT AUTO_INCREMENT PRIMARY KEY,
  companyId INT NOT NULL,
  title VARCHAR(200) NOT NULL,
  description TEXT NOT NULL,
  location VARCHAR(200) NOT NULL,
  type ENUM('onsite', 'remote', 'hybrid') DEFAULT 'onsite',
  stipend DECIMAL(10,2),
  duration VARCHAR(100) NOT NULL,
  requiredSkills TEXT,
  openings INT DEFAULT 1,
  lastDate DATE NOT NULL,
  status ENUM('pending', 'approved', 'rejected') DEFAULT 'pending',
  adminRemark TEXT,
  approvedAt DATETIME,
  createdAt DATETIME DEFAULT CURRENT_TIMESTAMP,
  updatedAt DATETIME DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
  CONSTRAINT fk_internship_company FOREIGN KEY (companyId) REFERENCES companies(id) ON DELETE CASCADE,
  INDEX idx_internship_company (companyId),
  INDEX idx_internship_status (status),
  INDEX idx_internship_lastdate (lastDate)
);

-- Applications table
CREATE TABLE IF NOT EXISTS applications (
  id INT AUTO_INCREMENT PRIMARY KEY,
  internshipId INT NOT NULL,
  studentId INT NOT NULL,
  coverLetter TEXT,
  status ENUM('applied', 'shortlisted', 'interview_scheduled', 'selected', 'rejected', 'withdrawn') DEFAULT 'applied',
  appliedAt DATETIME DEFAULT CURRENT_TIMESTAMP,
  updatedStatusAt DATETIME,
  companyRemark TEXT,
  createdAt DATETIME DEFAULT CURRENT_TIMESTAMP,
  updatedAt DATETIME DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
  CONSTRAINT fk_app_internship FOREIGN KEY (internshipId) REFERENCES internships(id) ON DELETE CASCADE,
  CONSTRAINT fk_app_student FOREIGN KEY (studentId) REFERENCES students(id) ON DELETE CASCADE,
  UNIQUE KEY unique_application (internshipId, studentId),
  INDEX idx_app_internship (internshipId),
  INDEX idx_app_student (studentId),
  INDEX idx_app_status (status)
);

-- Interviews table
CREATE TABLE IF NOT EXISTS interviews (
  id INT AUTO_INCREMENT PRIMARY KEY,
  applicationId INT NOT NULL UNIQUE,
  scheduledAt DATETIME NOT NULL,
  mode ENUM('online', 'offline') NOT NULL,
  meetingLink VARCHAR(500),
  venue TEXT,
  duration INT COMMENT 'Duration in minutes',
  notes TEXT,
  status ENUM('scheduled', 'completed', 'cancelled', 'rescheduled') DEFAULT 'scheduled',
  createdAt DATETIME DEFAULT CURRENT_TIMESTAMP,
  updatedAt DATETIME DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
  CONSTRAINT fk_interview_app FOREIGN KEY (applicationId) REFERENCES applications(id) ON DELETE CASCADE,
  INDEX idx_interview_app (applicationId),
  INDEX idx_interview_date (scheduledAt)
);

-- Notifications table
CREATE TABLE IF NOT EXISTS notifications (
  id INT AUTO_INCREMENT PRIMARY KEY,
  userId INT NOT NULL,
  title VARCHAR(200) NOT NULL,
  message TEXT NOT NULL,
  type ENUM('internship_approved', 'internship_rejected', 'application_update', 'interview_scheduled', 'selection', 'rejection', 'general') DEFAULT 'general',
  isRead BOOLEAN DEFAULT FALSE,
  relatedId INT,
  relatedType VARCHAR(50),
  createdAt DATETIME DEFAULT CURRENT_TIMESTAMP,
  updatedAt DATETIME DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
  CONSTRAINT fk_notif_user FOREIGN KEY (userId) REFERENCES users(id) ON DELETE CASCADE,
  INDEX idx_notif_user (userId),
  INDEX idx_notif_read (isRead)
);
