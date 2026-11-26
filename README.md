# HireHub

HireHub is a full-stack job portal web application built with Next.js and MongoDB. It supports job seekers, employers, and company employees with role-based workflows for job discovery, applications, hiring management, and profile administration.

**Live Demo:** [job-portal-lict.vercel.app](https://job-portal-lict.vercel.app)  
**Repository:** [github.com/Dilkumarstha/hirehub](https://github.com/Dilkumarstha/hirehub)

## Overview

HireHub provides an end-to-end hiring workflow in a single Next.js application:

- **Job seekers** can register, browse jobs, save listings, apply with a CV and cover letter, and track application status.
- **Companies** can create and manage job postings, review applicants, update application statuses, and manage employee/team access.
- **Employees** can work under a company account with company-scoped access for hiring operations.

## Key Features

### Authentication & Role-Based Access
- User registration and login for `seeker`, `company`, and `employee` roles.
- Cookie-based session authentication.
- Middleware-protected company and seeker dashboard routes.

### Job Seeker Experience
- Job search with filters for keywords, location, and job type.
- Personalized job relevance scoring based on profile, skills, and search history.
- Save jobs and view saved listings.
- Apply to jobs with uploaded CV and cover letter.
- Track application status: pending, approved, or rejected.
- Manage seeker profile details including skills, education, experience, projects, and documents.

### Employer & Team Experience
- Company dashboard for managing job postings.
- Create, edit, and delete job listings.
- View applicants per job and update application status/interview messaging.
- Employee/team management under a company account.
- Company and seeker public profile views.

### Platform & Data
- MongoDB persistence with Mongoose models for users, jobs, and applications.
- Next.js App Router pages and route handlers for API endpoints.
- Server Actions for core application workflows.
- Responsive UI styled with Tailwind CSS and enhanced with Framer Motion/Lucide icons.

## Tech Stack

| Layer | Technology |
|---|---|
| Framework | Next.js 16 (App Router) |
| Language | JavaScript (React 19) |
| Database | MongoDB |
| ODM | Mongoose |
| Styling | Tailwind CSS 4 |
| UI/Animation | Lucide React, Framer Motion |
| Linting | ESLint |

## Project Structure

```text
.
├── public/                  # Static assets and uploads
├── src/
│   ├── app/                 # App Router pages and API route handlers
│   │   ├── api/             # REST-style endpoints (auth, jobs, applications, profile, etc.)
│   │   ├── company/         # Company dashboard, jobs, applicants, team pages
│   │   ├── seeker/          # Seeker dashboard and saved jobs
│   │   ├── jobs/            # Job details pages
│   │   ├── login/           # Login page
│   │   ├── register/        # Registration page
│   │   └── profile/         # Profile page
│   ├── components/          # Reusable UI and feature components
│   ├── lib/                 # Server actions, auth helpers, DB connection
│   ├── models/              # Mongoose schemas (User, Job, Application)
│   └── middleware.js        # Route protection for role-based dashboards
├── API_REFERENCE.md         # API endpoint reference
├── package.json
└── README.md
```

## Getting Started

### Prerequisites

- Node.js 18+ (recommended: latest LTS)
- npm, pnpm, yarn, or bun
- MongoDB database (local or MongoDB Atlas)

### Installation

1. **Clone the repository**
   ```bash
   git clone https://github.com/Dilkumarstha/hirehub.git
   cd hirehub
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **Configure environment variables**

   Create a `.env.local` file in the project root:

   ```env
   MONGODB_URI=your_mongodb_connection_string
   ```

4. **Run the development server**
   ```bash
   npm run dev
   ```

5. Open [http://localhost:3000](http://localhost:3000) in your browser.

## Available Scripts

| Command | Description |
|---|---|
| `npm run dev` | Start the development server |
| `npm run build` | Create a production build |
| `npm run start` | Start the production server |
| `npm run lint` | Run ESLint checks |

## Environment Variables

| Variable | Required | Description |
|---|---|---|
| `MONGODB_URI` | Yes | MongoDB connection string used by Mongoose |

## API Reference

The repository includes an API reference document: [`API_REFERENCE.md`](./API_REFERENCE.md).

Main endpoint groups include:

- `/api/auth/*` — registration, login, logout
- `/api/jobs/*` — job listing, creation, details, save
- `/api/applications/*` — application submission and status tracking
- `/api/profile` — authenticated user profile
- `/api/company/*` — company job management
- `/api/seeker/*` — seeker saved jobs
- `/api/admin/*` — admin-related user operations

## Deployment

HireHub can be deployed on Vercel or any platform supporting Next.js applications.

1. Set `MONGODB_URI` in the deployment environment.
2. Run `npm run build` to verify the production build.
3. Deploy using your preferred provider (e.g., Vercel).

## Notes

- This project was developed as an academic/college project and demonstrates practical full-stack job portal workflows.
- Authentication currently uses a simple cookie-based session for demo/application purposes; production deployments should add hardened security controls (password hashing, CSRF protections, secure session strategy, input/file validation, rate limiting, etc.).

## Author

**Dil Kumar Shrestha**  
GitHub: [@Dilkumarstha](https://github.com/Dilkumarstha)
