# TaskMatrix – Agile Project Management System

**A Modern Fullstack Project Management Platform**

TaskMatrix is a web-based Agile Project Management application designed to help software development teams organize projects, manage tasks, collaborate with team members, and track project progress through an intuitive dashboard and Kanban board.

---

## 1. Project Overview

TaskMatrix aims to simplify team collaboration and project management by providing a centralized platform where users can create projects, assign tasks, monitor deadlines, track progress, and communicate with team members.

The application will support role-based access for Admins, Managers, and Team Members.

### Problem Statement

Development teams often use multiple tools to manage projects, tasks, deadlines, and team communication. This can create confusion, reduce productivity, and make progress tracking difficult.

TaskMatrix aims to solve this problem by bringing essential project management features into one platform.

### Project Objectives

- Simplify project and task management.
- Improve team collaboration.
- Track project progress in real time.
- Manage task priorities and deadlines.
- Provide a clear overview of team productivity.

---

## 2. Project Information

| Field | Details |
|---|---|
| Project Name | TaskMatrix |
| Project Type | Agile Project Management System |
| Designated Track | Fullstack Development – Track B |
| Project Phase | Capstone – Sprint 13 |
| Application Type | Web Application |
| Database | MongoDB Atlas |
| Architecture | Client-Server Architecture |

---

## 3. Target Users

### Admin
- Manage users and team access.
- Monitor projects.
- Manage platform-level permissions.

### Project Manager
- Create and manage projects.
- Add team members.
- Assign tasks.
- Monitor project progress.

### Team Member
- View assigned tasks.
- Update task status.
- Add comments.
- Track deadlines and project activities.

---

## 4. Technology Stack

### Frontend
- React.js
- Vite
- JavaScript
- Tailwind CSS
- Shadcn UI
- Lucide Icons

### Backend
- Node.js
- Express.js
- JavaScript
- RESTful APIs
- Socket.IO (planned for real-time collaboration)

### Database
- MongoDB Atlas
- Mongoose ODM

### Authentication & Security
- JSON Web Tokens (JWT)
- bcrypt for password hashing
- Role-Based Access Control (RBAC)
- Express middleware

### Development & Testing Tools
- Visual Studio Code
- Git and GitHub
- Postman
- Figma

### Deployment Plan
- Frontend: Vercel
- Backend: Render
- Database: MongoDB Atlas

---

## 5. Core Features (Prioritized)

### Priority 1 – Essential Features
- User Registration and Login
- JWT Authentication
- Role-Based Access Control
- Dashboard with project statistics
- Create, Read, Update and Delete Projects
- Create, Read, Update and Delete Tasks
- Assign Tasks to Team Members
- Task Status Management
- Task Priority Management
- Due Date Management

### Priority 2 – Collaboration Features
- Kanban Board
- Team Member Management
- Task Comments
- Project Activity Logs
- Project Progress Tracking
- Search and Filtering

### Priority 3 – Advanced Features
- Real-Time Task Updates using Socket.IO
- Notifications
- Deadline Reminders
- Advanced Analytics
- Improved Mobile Experience

---

## 6. UI/UX Design – Figma

TaskMatrix UI/UX designs are created in Figma with a responsive desktop and mobile-first approach.

### Designed Screens
1. Login / Register
2. Dashboard
3. Kanban Board
4. Project Details
5. Task Details
6. Team Management
7. Mobile Responsive Screens

### Figma Design Link

UI/UX:-https://www.figma.com/proto/zu0ATrFHhNQIvuOqvrlKa3/TaskMatrix?node-id=1-423&p=f&t=GH7VWUtQ2LyMNDFS-1&scaling=min-zoom&content-scaling=fixed&page-id=0%3A1
---

## 7. Database Architecture – MongoDB

TaskMatrix will use MongoDB Atlas with five primary collections.

### 1. Users
Stores user account information.

Fields:
- _id
- name
- email
- password
- role
- avatar
- createdAt

### 2. Projects
Stores project information.

Fields:
- _id
- name
- description
- ownerId
- members
- status
- createdAt

### 3. Tasks
Stores project tasks and assignments.

Fields:
- _id
- title
- description
- projectId
- assignedTo
- createdBy
- status
- priority
- dueDate
- createdAt

### 4. Comments
Stores comments associated with tasks.

Fields:
- _id
- taskId
- userId
- message
- createdAt

### 5. ActivityLogs
Stores project and task activity records.

Fields:
- _id
- userId
- projectId
- taskId
- action
- description
- createdAt

### ER Diagram

![TaskMatrix ER Diagram](docs/ERD.png)

---

## 8. System Architecture

TaskMatrix follows a client-server architecture.

### Architecture Components

**Frontend**
- React handles the user interface.
- Vite provides the development environment.
- Tailwind CSS and Shadcn UI provide reusable UI components.

**Backend**
- Node.js and Express handle server-side logic.
- REST APIs handle application requests.
- JWT middleware handles authentication and authorization.
- Socket.IO is planned for real-time updates.

**Database**
- MongoDB Atlas stores users, projects, tasks, comments, and activity logs.
- Mongoose manages database models and relationships.

### Architecture Diagram

![TaskMatrix System Architecture](docs/architecture.png)

---

## 9. Planned API Endpoints

The following REST API endpoints are planned for the application.

### Authentication APIs

| Method | Endpoint | Purpose |
|---|---|---|
| POST | /api/auth/register | Register user |
| POST | /api/auth/login | Login user |
| GET | /api/auth/me | Get current user |

### User APIs

| Method | Endpoint | Purpose |
|---|---|---|
| GET | /api/users | Get team members |
| GET | /api/users/:id | Get user details |
| PUT | /api/users/:id | Update user |

### Project APIs

| Method | Endpoint | Purpose |
|---|---|---|
| POST | /api/projects | Create project |
| GET | /api/projects | Get projects |
| GET | /api/projects/:id | Get project details |
| PUT | /api/projects/:id | Update project |
| DELETE | /api/projects/:id | Delete project |

### Task APIs

| Method | Endpoint | Purpose |
|---|---|---|
| POST | /api/tasks | Create task |
| GET | /api/tasks | Get tasks |
| GET | /api/tasks/:id | Get task details |
| PUT | /api/tasks/:id | Update task |
| DELETE | /api/tasks/:id | Delete task |

### Collaboration APIs

| Method | Endpoint | Purpose |
|---|---|---|
| POST | /api/tasks/:id/comments | Add comment |
| GET | /api/tasks/:id/comments | Get task comments |
| GET | /api/activity | Get activity logs |

---

## 10. Security Considerations

- Passwords will be hashed using bcrypt.
- JWT will be used for authenticated sessions.
- Protected routes will require valid authentication.
- Role-based permissions will control access.
- Input validation will be applied to API requests.
- Environment variables will be used for sensitive configuration.
- Users will only access resources they are authorized to use.

---

## 11. Development Roadmap

| Sprint | Planned Work |
|---|---|
| Sprint 13 | Project planning, PRD, UI/UX, ERD and architecture |
| Sprint 14 | MVP development and authentication |
| Sprint 15 | Full CRUD and core project management features |
| Sprint 16 | Advanced features, real-time integration and UI polish |
| Sprint 17 | Testing, CI/CD, deployment and go-live |

---

## 12. Non-Functional Requirements

- Responsive desktop and mobile interface.
- Maintainable and modular code structure.
- Secure authentication and authorization.
- Consistent API response structure.
- Efficient database queries.
- User-friendly navigation.
- Reliable error handling.

---

## 13. Future Enhancements

- AI-powered task suggestions.
- Smart task prioritization.
- Advanced project analytics.
- Email and push notifications.
- Calendar integration.
- Team productivity reports.

---

## 14. Project Repository Structure

```text
prodesk-capstone-TaskMatrix/
│
├── docs/
│   ├── ERD.png
│   ├── architecture.png
│
│
├── frontend/
│
├── backend/
│
├── README.md
│
└── Prompts.md
```

---

## 15. Project Status

**Current Stage:** Sprint 13 – Planning and Architecture

The project requirements, UI/UX designs, database structure, and system architecture are being prepared before implementation.

Functional development and deployment will be completed in the upcoming capstone sprints.

---

## 16. Acknowledgement

This project is being developed as part of the Prodesk IT Internship Capstone Program.

**Project:** TaskMatrix  
**Track:** Fullstack Development – Track B  
**Developer:** Samfraj Ali