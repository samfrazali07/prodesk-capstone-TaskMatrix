# TaskMatrix – AI-Assisted Development Log

**Sprint:** 14 – The Walking Skeleton  
**Track:** B – Fullstack Developer  
**Technology:** React, Vite, Node.js, Express, MongoDB, Mongoose, JWT

## Prompt 1 – Project Architecture
**Goal:** Analyze the existing TaskMatrix project and understand its frontend, backend and database structure.

**Outcome:** Reviewed existing architecture, ERD, database models and technology stack.

## Prompt 2 – Backend Authentication
**Goal:** Implement secure registration, login and JWT authentication.

**Outcome:**
- Created User model using Mongoose.
- Implemented password hashing using bcryptjs.
- Developed Register, Login and Current User APIs.
- Added JWT authentication middleware.
- Protected Project and Task APIs.

## Prompt 3 – Frontend Integration
**Goal:** Connect React frontend with backend authentication APIs.

**Outcome:**
- Created Login and Register pages.
- Implemented AuthContext and authentication services.
- Integrated Axios with JWT headers.
- Added authentication state management.

## Prompt 4 – Protected Dashboard
**Goal:** Implement secure dashboard access and logout functionality.

**Outcome:**
- Implemented ProtectedRoute.
- Integrated authenticated user details.
- Added logout functionality.
- Connected dashboard with protected APIs.

## Prompt 5 – Deployment & Testing
**Goal:** Prepare the application for production deployment and testing.

**Outcome:**
- Configured environment variables.
- Prepared Vercel and Render deployment.
- Configured MongoDB Atlas and CORS.
- Prepared API testing and authentication verification.

## AI Development Summary

AI assistance was used for architecture analysis, code generation, authentication implementation, API integration, debugging and documentation.

All generated code was reviewed and integrated into the existing TaskMatrix project.

**Final Objective:** Build a functional MVP with secure authentication, JWT authorization and protected dashboard access.

---

**Sprint:** 15 – Feature Complete (Fullstack CRUD & Ownership Security)  
**Track:** B – Fullstack Developer  
**Technology:** React, Vite, Tailwind CSS, Axios, React Router DOM, Node.js, Express, MongoDB Atlas, Mongoose, JWT, bcryptjs

## Sprint 15 – Prompt 1 – Existing Project Inspection
**Goal:** Inspect the Sprint 14 TaskMatrix codebase, models, middleware, controllers, routes, and frontend pages.

**Outcome:**
- Verified existing JWT authentication (`authController.js`, `authMiddleware.js`), Mongoose models (`User`, `Project`, `Task`), and frontend `AuthContext` + `api.js` Axios interceptors.
- Identified gaps: missing `Project` & `Task` dedicated frontend CRUD pages, missing `updateProject` & `getProjectById` frontend service methods, missing `projectId` reassignment in `updateTask`, missing cascade cleanup of tasks when deleting a project, and `To Do` / `Completed` status alignment.

## Sprint 15 – Prompt 2 – Secure Backend CRUD & Ownership Validation
**Goal:** Harden all Project and Task REST endpoints with strict JWT authentication and ownership checks.

**Outcome:**
- Updated `backend/models/Task.js` to support `To Do`, `In Progress`, and `Completed` statuses (while preserving Sprint 14 compatibility).
- Hardened `backend/controllers/projectController.js`: validated non-empty project names on update, enforced owner-only `PUT`/`DELETE` (403 Forbidden), and cleaned up associated tasks on project deletion.
- Hardened `backend/controllers/taskController.js`: added `dueDate` validation, `projectId` reassignment with target project ownership verification, project access check on `?projectId=` filtering, and populated `projectId` in `createTask`/`updateTask` responses.

## Sprint 15 – Prompt 3 – Frontend Integration & Optimistic UI
**Goal:** Connect React frontend with all Project and Task CRUD APIs and implement optimistic deletion.

**Outcome:**
- Added `getProjectById` and `updateProject` to `frontend/src/services/projectService.js`, and `getTaskById` to `frontend/src/services/taskService.js`.
- Created `frontend/src/components/Navbar.jsx` and `frontend/src/components/ConfirmDialog.jsx`, and registered `/projects` and `/tasks` routes in `frontend/src/App.jsx`.
- Enhanced `frontend/src/pages/Dashboard.jsx` to display live backend counts for Total Projects, Total Tasks, Completed Tasks, Pending Tasks, and In Progress Tasks.
- Created `frontend/src/pages/Projects.jsx` and `frontend/src/pages/Tasks.jsx` with Create/Edit modals, project dropdowns, form validation, loading/empty states, and optimistic UI deletion with automatic state rollback on API failure.

## Sprint 15 – Prompt 4 – Testing & Documentation
**Goal:** Verify frontend production build, backend syntax, API endpoints, and update project documentation.

**Outcome:**
- Verified backend JavaScript syntax (`node --check`) and frontend production build (`vite build`).
- Updated `README.md` and `Prompts.md` with Sprint 15 endpoints, environment variables, Postman testing checklist, and Render/Vercel deployment instructions.
