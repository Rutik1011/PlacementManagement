# 🎓 Smart Internship & Placement Management System (SIPMS)

A production-ready full-stack web application for managing internships, student applications, interviews, and placements with role-based access control.

---

## 🏗️ Tech Stack

| Layer | Tech |
|-------|------|
| Frontend | React JS (Vite), Tailwind CSS, Axios, React Router, Chart.js |
| Backend | Node.js, Express.js, JWT Auth, RBAC, MVC pattern |
| Database | MySQL + Sequelize ORM |
| Security | Helmet, Rate Limiting, bcrypt, CORS, XSS protection |

---

## 👥 User Roles

- **Admin** — Full system control, analytics, approvals
- **Student** — Browse & apply for internships, track status
- **Company** — Post internships, manage applications, schedule interviews

---

## 📁 Project Structure

```
sipms/
├── backend/
│   ├── config/          # DB config
│   ├── controllers/     # Business logic
│   ├── middlewares/     # Auth, validation, upload, error handling
│   ├── models/          # Sequelize models
│   ├── routes/          # Express routes
│   ├── services/        # Auth, notification services
│   ├── utils/           # Logger, API response, seeder
│   ├── uploads/         # Uploaded files
│   ├── app.js
│   └── server.js
├── frontend/
│   └── src/
│       ├── components/  # Reusable UI components
│       ├── context/     # Auth context
│       ├── layouts/     # Dashboard layout
│       ├── pages/       # Admin, Student, Company pages
│       ├── routes/      # Protected routes
│       └── services/    # Axios API service
├── schema.sql           # MySQL schema
└── README.md
```

---

## 🚀 Quick Setup

### Prerequisites
- Node.js v18+
- MySQL 8+

### 1. Database Setup

```bash
mysql -u root -p < schema.sql
```

Or manually create the database:
```sql
CREATE DATABASE sipms_db;
```

### 2. Backend Setup

```bash
cd backend
npm install
cp .env.example .env
# Edit .env with your MySQL credentials and JWT secrets
npm run seed      # Seed demo data
npm run dev       # Start dev server (port 5000)
```

### 3. Frontend Setup

```bash
cd frontend
npm install
cp .env.example .env
npm run dev       # Start Vite dev server (port 5173)
```

---

## 🔑 Demo Credentials

| Role | Email | Password |
|------|-------|----------|
| Admin | admin@sipms.com | Admin@123 |
| Student | rahul@student.com | Student@123 |
| Student | priya@student.com | Student@123 |
| Company | hr@techcorp.com | Company@123 |
| Company | hr@innosoft.com | Company@123 |

---

## 📡 API Endpoints

### Auth
| Method | Endpoint | Description |
|--------|----------|-------------|
| POST | `/api/auth/register` | Register new user |
| POST | `/api/auth/login` | Login |
| POST | `/api/auth/refresh-token` | Refresh JWT |
| POST | `/api/auth/logout` | Logout |
| GET | `/api/auth/me` | Get current user |

### Students
| Method | Endpoint | Description |
|--------|----------|-------------|
| GET | `/api/students/profile` | Get profile |
| PUT | `/api/students/profile` | Update profile |
| POST | `/api/students/resume` | Upload resume (PDF) |
| POST | `/api/students/certificate` | Upload certificate |
| GET | `/api/students` | List all (Admin only) |

### Companies
| Method | Endpoint | Description |
|--------|----------|-------------|
| GET | `/api/companies/profile` | Get profile |
| PUT | `/api/companies/profile` | Update profile |
| GET | `/api/companies` | List all (Admin) |
| PATCH | `/api/companies/:id/verify` | Verify company (Admin) |

### Internships
| Method | Endpoint | Description |
|--------|----------|-------------|
| GET | `/api/internships` | Browse internships |
| GET | `/api/internships/my` | Company's internships |
| GET | `/api/internships/:id` | Internship details |
| POST | `/api/internships` | Post internship (Company) |
| PUT | `/api/internships/:id` | Update (Company) |
| PATCH | `/api/internships/:id/review` | Approve/Reject (Admin) |

### Applications
| Method | Endpoint | Description |
|--------|----------|-------------|
| POST | `/api/applications` | Apply for internship |
| GET | `/api/applications/my` | My applications (Student) |
| GET | `/api/applications/internship/:id` | Applications for internship |
| PATCH | `/api/applications/:id/status` | Update status |
| DELETE | `/api/applications/:id/withdraw` | Withdraw application |

### Interviews
| Method | Endpoint | Description |
|--------|----------|-------------|
| POST | `/api/interviews` | Schedule interview |
| GET | `/api/interviews` | Get interviews (role-based) |
| PATCH | `/api/interviews/:id/status` | Update status |

### Analytics (Admin)
| Method | Endpoint | Description |
|--------|----------|-------------|
| GET | `/api/analytics/dashboard` | Dashboard statistics |

### Notifications
| Method | Endpoint | Description |
|--------|----------|-------------|
| GET | `/api/notifications` | Get notifications |
| GET | `/api/notifications/unread-count` | Unread count |
| PATCH | `/api/notifications/:id/read` | Mark as read |
| PATCH | `/api/notifications/mark-all-read` | Mark all read |

---

## 🔄 Business Workflows

### Internship Approval Flow
```
Company Posts → PENDING → Admin Reviews → APPROVED or REJECTED
                                             ↓
                                   Visible to Students
```

### Application Flow
```
Student Applies → APPLIED → Company Shortlists → SHORTLISTED
                                → Interview Scheduled → INTERVIEW_SCHEDULED
                                   → SELECTED or REJECTED
```

---

## 🔒 Security Features
- JWT access & refresh tokens
- bcrypt password hashing (cost 12)
- Rate limiting (200 req/15min, 20 login/15min)
- Helmet security headers
- CORS configuration
- Input validation (Joi)
- File upload restrictions (PDF only, 5MB max)
- SQL injection protection via Sequelize ORM

---

## 🚀 Production Deployment

### Environment Variables (Production)
```
NODE_ENV=production
JWT_SECRET=<64-char random string>
JWT_REFRESH_SECRET=<64-char random string>
DB_PASSWORD=<strong password>
CLIENT_URL=https://yourdomain.com
```

### Build Frontend
```bash
cd frontend && npm run build
# Serve dist/ with nginx or Express static
```

### Process Manager
```bash
npm install -g pm2
pm2 start backend/server.js --name sipms-backend
pm2 save && pm2 startup
```
