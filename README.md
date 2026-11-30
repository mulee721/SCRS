# Student Course Registration System (SCRS)

A full-stack web application designed to simplify university course registration and academic management through a centralized digital platform.

SCRS helps students access available courses and manage registrations, enables lecturers to view their assigned courses, and provides administrators with tools to manage academic activities.

## 🎯 Project Objectives

- Simplify and digitize the course registration process.
- Reduce manual work and registration errors.
- Improve access to academic information.
- Centralize student, lecturer, course, and semester management.

## ✨ Key Features

- **Student Dashboard:** Browse courses, register, and track registration status.
- **Lecturer Dashboard:** View assigned courses and academic information.
- **Admin Dashboard:** Manage students, lecturers, departments, courses, and semesters.
- **Authentication:** Secure login and role-based access control.
- **Course Management:** Organize courses and registration information.

## 🛠️ Technology Stack

| Component | Technologies |
|---|---|
| Frontend | React, TypeScript, Tailwind CSS |
| Routing | React Router |
| API Communication | Axios |
| Backend | NestJS |
| Database | MongoDB |
| ODM | Mongoose |
| API Documentation | Swagger / OpenAPI |
| Version Control | Git and GitHub |

## 🏗️ System Architecture

SCRS uses a client-server architecture:

- **Frontend:** Provides user interfaces and communicates with backend APIs.
- **Backend:** Handles business logic, authentication, validation, and API requests.
- **Database:** Stores and manages application data using MongoDB.

## 🚀 Getting Started

### Prerequisites

- Node.js
- npm
- MongoDB (local installation or MongoDB Atlas)
- Git

### Installation

Clone the repository:

```bash
git clone YOUR_GITHUB_REPOSITORY_URL
cd SCRS
```

Install backend dependencies:

```bash
cd Backend
npm install
```

Configure your `.env` file using `.env.example`.

Install frontend dependencies in another terminal:

```bash
cd Frontend
npm install
```

### Run the Application

Start the backend:

```bash
cd Backend
npm run start:dev
```

Start the frontend:

```bash
cd Frontend
npm run dev
```

The frontend and backend development URLs will be displayed in their respective terminals.

## 📚 API Documentation

If Swagger is configured, access the API documentation at:

```text
http://localhost:3000/api/docs
```

## 🔐 Security

The system uses security practices such as:

- Authentication and role-based authorization.
- Password hashing.
- Input validation.
- Protected API endpoints.
- Environment-based configuration.

## 🔮 Future Improvements

- Email and SMS notifications.
- Academic transcript generation.
- Advanced reporting and analytics.
- Mobile application support.
- Improved course prerequisite validation.

## 👨‍💻 Project Information

**Project:** Student Course Registration System  
**Category:** Full-Stack Web Application  
**Frontend:** React and TypeScript  
**Backend:** NestJS  
**Database:** MongoDB  
**Purpose:** Improving university course registration and academic administration.

---

Developed as an academic project to apply practical full-stack web development concepts to university administration.