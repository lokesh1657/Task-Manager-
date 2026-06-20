# 📋 O2H Task Manager (Advanced Version)

A full-stack project management portal where users can register, log in, and manage their own tasks — built for the O2H Full Stack Developer Fresher assessment (Mock + Advanced Version).

---

## 🛠 Tech Stack

**Frontend:**
- React.js (Create React App)
- Tailwind CSS
- Axios
- React Router DOM
- Lucide React Icons
- React Hot Toast

**Backend:**
- Node.js, Express.js
- MongoDB, Mongoose
- JWT Authentication
- Bcryptjs
- Dotenv, CORS

---

## ✅ Main Features

- User registration and login (JWT based authentication)
- Each user can only see and manage their own tasks
- Create, view, complete, and delete tasks
- Search tasks by title
- Filter tasks by status (Pending / In Progress / Completed)
- Sort tasks by created date (newest / oldest)
- Pagination on the dashboard
- Dashboard statistics (total, pending, in progress, completed)
- Deleted tasks are soft-deleted and can be restored
- Task history log (tracks created, updated, completed, deleted, restored)
- Dark mode / light mode toggle
- Responsive, mobile-friendly UI
- Loading indicators and empty states

---

## 📁 Folder Structure

```
project-root/
├── frontend/
│   └── src/
│       ├── components/   # Navbar, TaskCard, StatsCards, SearchBar,
│       │                 # Pagination, Loader, EmptyState, ProtectedRoute
│       ├── pages/        # Dashboard, AddTask, Login, Register,
│       │                 # History, DeletedTasks
│       ├── context/      # AuthContext, ThemeContext
│       └── services/     # api.js, authService.js, taskService.js
└── backend/
    ├── routes/           # authRoutes.js, taskRoutes.js
    ├── controllers/      # authController.js, taskController.js
    ├── models/           # User.js, Task.js, History.js
    ├── middleware/        # authMiddleware.js
    └── config/           # db.js
```

---

## ⚙️ Setup Steps

### Prerequisites
- Node.js (v16 or above)
- MongoDB running locally OR a MongoDB Atlas connection string

### 1. Clone the repository

```bash
git clone https://github.com/your-username/task-manager.git
cd task-manager
```

### 2. Backend Setup

```bash
cd backend
npm install
```

Create a `.env` file in `backend/` (see `.env.example`):

```env
PORT=5000
MONGO_URI=mongodb://localhost:27017/taskmanager
JWT_SECRET=your_jwt_secret_key_here
CLIENT_URL=http://localhost:3000
```

Start the backend:

```bash
npm start
```

Server runs on `http://localhost:5000`

### 3. Frontend Setup

```bash
cd ../frontend
npm install
```

Create a `.env` file in `frontend/` (see `.env.example`):

```env
REACT_APP_API_URL=http://localhost:5000/api
```

Start the frontend:

```bash
npm start
```

App runs on `http://localhost:3000`

---

## 📡 API Documentation

Base URL: `http://localhost:5000/api`

### Auth APIs

**POST /auth/register** — Register a new user
```json
{ "name": "Prem Kumar", "email": "prem@example.com", "password": "123456" }
```

**POST /auth/login** — Login and receive JWT token
```json
{ "email": "prem@example.com", "password": "123456" }
```

**GET /auth/profile** — Get logged-in user profile *(requires Bearer token)*

---

### Task APIs *(all require `Authorization: Bearer <token>`)*

**GET /tasks** — Get all tasks of the logged-in user
Query params: `?status=Pending` `?search=login` `?page=1&limit=6` `?sort=oldest`

**POST /tasks** — Create a new task
```json
{ "title": "Build Login Page", "description": "Create a responsive login page", "status": "Pending" }
```

**PUT /tasks/:id** — Update task status
```json
{ "status": "Completed" }
```

**DELETE /tasks/:id** — Soft delete a task

**GET /tasks/meta/stats** — Dashboard statistics (total, pending, in progress, completed)

**GET /tasks/meta/deleted** — View deleted tasks

**PUT /tasks/:id/restore** — Restore a deleted task

**GET /tasks/meta/history** — View task activity history

---

## 🗄 Database Models

**User:** name, email, password (hashed), timestamps

**Task:** title, description, status, user (ref), deletedAt, timestamps

**History:** task (ref), user (ref), action (CREATED/UPDATED/COMPLETED/DELETED/RESTORED), taskTitle, timestamps

---

## 📝 Assumptions

1. Only a logged-in user can access and manage tasks; each user sees only their own tasks.
2. Deleted tasks are soft-deleted (a `deletedAt` timestamp is set) rather than permanently removed, so they can be restored.
3. Description must be at least 20 characters, as required by the assessment.
4. Status can be `Pending`, `In Progress`, or `Completed`.
5. MongoDB is used as the database, with Mongoose for schema modeling.
6. JWT is used for authentication; the token is stored in `localStorage` on the frontend.
7. Tailwind CSS is loaded via CDN in `public/index.html` to avoid extra build configuration.
8. Unit tests were not included in this submission.

---

## 🔗 Example Git Commit History

```
Initial project setup
Implemented User model and JWT authentication
Implemented task APIs (GET, POST, PUT, DELETE)
Added search, filter, sort, and pagination to task APIs
Added soft delete, restore, and task history tracking
Added React Dashboard with stats, search and pagination
Added Login and Register pages
Integrated frontend with backend via Axios
Added dark mode toggle and responsive design
Updated README
```
