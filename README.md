# Job Fair Platform – SDCE Project 4

A full-stack web application connecting Computer Engineering students with technology companies at university job fairs.

**Made by:** Gergő Turcsány

---

## Tech Stack

| Layer | Technology |
|-------|-----------|
| Frontend | React.js 18, React Router v6, Axios, CSS |
| Backend | Node.js, Express.js |
| Database | PostgreSQL 18 |
| Authentication | JWT (jsonwebtoken), bcryptjs |

---

## Prerequisites

- Node.js v18+
- PostgreSQL 18
- npm

---

## Setup Instructions

### 1. Clone the repository
```bash
git clone <repository-url>
cd job-fair-platform
```

### 2. Database setup
```bash
# Create the database
psql -U postgres -c "CREATE DATABASE job_fair_db;"

# Run schema
psql -U postgres -d job_fair_db -f backend/db/schema.sql

# Run seed data
psql -U postgres -d job_fair_db -f backend/db/seed.sql

# Run migrations
psql -U postgres -d job_fair_db -f backend/db/applications_migration.sql
psql -U postgres -d job_fair_db -f backend/db/company_details_migration.sql
```

### 3. Backend setup
```bash
cd backend
npm install
```

Create `backend/.env`:
```
PORT=5000
DATABASE_URL=postgresql://postgres:root@localhost:5432/job_fair_db
JWT_SECRET=your_jwt_secret_here
```

Start the backend:
```bash
npm run dev
```

### 4. Frontend setup
```bash
cd frontend
npm install
npm start
```

The app will be available at **http://localhost:3001**

---

## Project Structure

```
job-fair-platform/
├── backend/
│   ├── config/
│   │   └── db.js                    # PostgreSQL connection pool
│   ├── controllers/
│   │   ├── authController.js        # Register / Login / Me
│   │   ├── companyController.js     # Company CRUD
│   │   ├── jobController.js         # Job CRUD
│   │   ├── jobFairController.js     # Job Fair CRUD
│   │   ├── meetingController.js     # Meeting scheduling
│   │   ├── meetingSlotController.js # Slot management
│   │   └── applicationController.js # Job applications
│   ├── db/
│   │   ├── schema.sql               # Full DB schema
│   │   ├── seed.sql                 # Seed data
│   │   ├── applications_migration.sql
│   │   └── company_details_migration.sql
│   ├── middleware/
│   │   └── auth.js                  # JWT verification middleware
│   ├── routes/
│   │   ├── auth.js
│   │   ├── companies.js
│   │   ├── jobs.js
│   │   ├── jobFairs.js
│   │   ├── meetings.js
│   │   ├── meetingSlots.js
│   │   └── applications.js
│   ├── server.js
│   └── package.json
│
├── frontend/
│   ├── src/
│   │   ├── components/
│   │   │   ├── Navbar.jsx
│   │   │   ├── ApplyModal.jsx       # 3-step application flow
│   │   │   ├── CompanyModal.jsx     # Company detail modal
│   │   │   └── JobFairModal.jsx     # Job fair detail modal
│   │   ├── context/
│   │   │   └── AuthContext.jsx      # Global auth state
│   │   ├── pages/
│   │   │   ├── Home.jsx
│   │   │   ├── JobFairs.jsx
│   │   │   ├── Companies.jsx
│   │   │   ├── Jobs.jsx
│   │   │   ├── Meetings.jsx
│   │   │   ├── MyApplications.jsx
│   │   │   ├── Login.jsx
│   │   │   └── Register.jsx
│   │   ├── services/
│   │   │   └── api.js               # Axios API client
│   │   └── styles/
│   │       └── global.css
│   └── package.json
│
├── report_screenshots.html          # Screenshot report template
├── api_documentation.html           # Full API docs
└── README.md
```

---

## API Base URL

```
http://localhost:5000/api/v1
```

See `api_documentation.html` for full endpoint reference.

---

## User Roles

| Role | Permissions |
|------|-------------|
| **Student** | View fairs, companies, jobs · Apply · Book meetings · My Applications |
| **Company** | Manage company profile · Post jobs · View applications |
| **Organizer** | Manage job fairs · Manage companies |

---

## Default Test Accounts

Register at `/register` or use any existing seeded user. Roles available: `student`, `company`, `organizer`.

---

## Database Tables

| Table | Description |
|-------|-------------|
| `users` | All platform users |
| `companies` | Company profiles with benefits, location, salary range |
| `job_fairs` | Career fair events |
| `jobs` | Job listings with requirements |
| `meetings` | Scheduled student–company meetings |
| `meeting_slots` | Available time slots per company |
| `applications` | Student job applications |
| `company_job_fairs` | Many-to-many: companies ↔ job fairs |

---

## SDCE Integration

The platform is designed to integrate with other SDCE ecosystem modules:

- **JWT tokens** are stateless and can be validated by any SDCE module
- **User roles** follow the shared SDCE schema (Student / Company / Organizer)
- **Company and Student data** are exposed via REST API for consumption by the Internship Management Platform
- **Snake_case** database fields and **camelCase** JSON responses follow SDCE standards
