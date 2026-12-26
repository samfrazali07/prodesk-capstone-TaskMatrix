# TaskMatrix – AI-Assisted Development Log (Prompts.md)

## Sprint 14: The Walking Skeleton (Authentication & Core API Protection)

### Prompt 1 – Project Inspection & Sprint 14 Architecture
**Goal:** Inspect the Sprint 13 TaskMatrix repository (`README.md`, `doc/ERD.png`, `doc/architecture.png`) and design the Sprint 14 Walking Skeleton across `backend/` and `frontend/`.
**Outcome:**
- Verified Sprint 13 planned schema (`Users`, `Projects`, `Tasks`) and technology stack (React + Vite + Tailwind CSS + Node.js + Express + MongoDB Atlas + Mongoose + JWT).
- Added root `.gitignore` to exclude `node_modules/`, `.env`, and build artifacts.

### Prompt 2 – Backend Authentication & Protected APIs
**Goal:** Implement secure user registration, login, session verification, and route protection in `backend/`.
**Features Generated:**
- `backend/models/User.js`: Mongoose schema with `name`, `email` (unique, lowercase), `password` (`select: false`), `role`, `timestamps: true`, `bcryptjs` pre-save hashing (`genSalt(10)`), and `matchPassword()` helper.
- `backend/models/Project.js` & `backend/models/Task.js`: Mongoose models aligned with Sprint 13 ERD.
- `backend/middleware/authMiddleware.js`: JWT Bearer token verification using `JWT_SECRET`, attaching `req.user` and returning HTTP `401` for missing/invalid/expired tokens.
- `backend/controllers/authController.js` & `backend/routes/authRoutes.js`: `POST /api/auth/register`, `POST /api/auth/login`, `GET /api/auth/me`.
- `backend/controllers/projectController.js`, `backend/controllers/taskController.js`, `backend/routes/projectRoutes.js`, `backend/routes/taskRoutes.js`: Protected CRUD endpoints with user ownership/membership checks.
- `backend/server.js` & `backend/config/db.js`: MongoDB Atlas connection, startup env validation, CORS configuration via `CLIENT_URL`, and safe global error handling.

### Prompt 3 – Frontend Authentication, Context & Protected Dashboard
**Goal:** Build the React + Vite frontend authentication flow and connect it to the protected backend APIs.
**Features Generated:**
- `frontend/src/services/api.js` & `frontend/src/services/authService.js`: Axios instance configured via `VITE_API_URL`, automatic `Authorization: Bearer <token>` header injection, and `401`/`403`/network error handling.
- `frontend/src/context/AuthContext.jsx`: `login()`, `register()`, `logout()`, `currentUser`, `token`, `loading`, `isAuthenticated`, and automatic session restoration/validation via `GET /api/auth/me` on page refresh.
- `frontend/src/components/ProtectedRoute.jsx`: Loading state while verifying session and redirect to `/login` for unauthenticated users.
- `frontend/src/pages/Login.jsx`, `frontend/src/pages/Register.jsx`, `frontend/src/pages/Dashboard.jsx`: Full validation, loading states, error feedback, authenticated user display (`name`, `email`, `role`), `Logout` action, and live Project/Task creation connected to protected backend endpoints.
- `frontend/vercel.json`: SPA rewrite configuration for Vercel deployment.
