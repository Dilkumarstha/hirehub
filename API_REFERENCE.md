# 🚀 Job Portal API Reference

Base URL: `{{base}}/api`

> [!IMPORTANT]
> This document distinguishes between **Page Routes** (browser URLs) and **API Endpoints** (data calls).
> - Browser URL for registration: `http://localhost:3000/register`
> - API Endpoint for registration: `http://localhost:3000/api/auth/register` (Use this for Postman!)

---

## 🔐 Authentication Endpoints

### 1. Register Account
`POST /api/auth/register`
- **Role:** Public
- **Content-Type:** `application/json`

**Request Body:**
```json
{
  "name": "Full Name / Owner Name",
  "email": "Personal / Company Email",
  "password": "strongpassword123",
  "role": "seeker" | "company",
  "companyName": "Acme Corp" // Required for Employer
}
```

**Context for Employers:**
- `name` = Owner Name (e.g. Anil Shrestha)
- `email` = Company Email (e.g. hr@company.com)

**Sample Response:**
```json
{
  "success": true,
  "role": "company"
}
```

### 2. Login
`POST /api/auth/login`
- **Role:** Public
- **Sample Request:** `{ "email": "...", "password": "..." }`

### 3. Logout
`POST /api/auth/logout`
- **Role:** Authenticated User
- **Description:** Clears the authentication session.

---

## 💼 Job Management Endpoints

### 1. Get All Jobs
`GET /api/jobs`
- **Role:** Public / Seeker
- **Query Parameters:** `search`, `location`, `jobType`

**Sample Response:**
```json
[
  {
    "_id": "645a2b...",
    "title": "Senior Frontend Developer",
    "location": "Remote",
    "jobType": "Full-time",
    "companyId": {
      "_id": "645a1c...",
      "companyName": "TechFlow Inc"
    },
    "createdAt": "2024-05-01T10:00:00Z"
  }
]
```

### 2. Create Job
`POST /api/jobs`
- **Role:** Employer Owner / Employee
- **Body:** `{ "title": "...", "description": "...", "jobType": "...", ... }`

---

## 📝 Applications Endpoints

### 1. Submit Application
`POST /api/applications`
- **Role:** Seeker
- **Format:** `multipart/form-data` (requires `jobId`, `cv` file, and `coverLetter`)

### 2. Get My Applications
`GET /api/applications/seeker`
- **Role:** Seeker

---

## 👤 Profile Endpoints

### 1. Get Current Profile
`GET /api/profile`
- **Role:** Authenticated User

**Sample Response (Employer):**
```json
{
  "_id": "645f5b...",
  "name": "Anil Shrestha",
  "email": "hr@acme.com",
  "role": "company",
  "companyName": "Acme Corp",
  "companyEmail": "contact@acme.com",
  "companyPhone": "+1 234 567 890",
  "website": "https://acme.corp",
  "location": "Silicon Valley",
  "description": "Leading innovation in tech.",
  "profilePic": "/uploads/logo..."
}
```

---

> [!TIP]
> Ensure all **POST** requests in Postman have the `Content-Type: application/json` header set (unless using FormData for file uploads).
