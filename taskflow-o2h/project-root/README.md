# ⚡ TaskFlow — Project Task Manager

> Full Stack Task Management Portal | o2h Assessment Submission

---

## 🚀 Tech Stack

| Layer | Technology |
|---|---|
| Frontend | React.js, React Router, Axios, CSS |
| Backend | Node.js, Express.js |
| Database | MongoDB (Mongoose ODM) |
| Auth | JWT (JSON Web Tokens) |

---

## ✅ Features Implemented

### Core (Required)
- [x] View all tasks in card layout
- [x] Create a new task with validation
- [x] Mark task as Completed
- [x] Delete a task
- [x] Filter tasks by status (All / Pending / In Progress / Completed)
- [x] Responsive design (mobile-friendly)
- [x] Loading indicator while fetching
- [x] Empty state when no tasks

### Advanced (Bonus)
- [x] JWT Authentication (Register / Login)
- [x] Search tasks by title
- [x] Pagination (6 tasks per page)
- [x] Sort by Created Date (Newest / Oldest / A-Z)
- [x] Dashboard Statistics (Total / Pending / In Progress / Completed)
- [x] Dark Mode Toggle

---

## 📁 Folder Structure

```
project-root/
├── frontend/
│   ├── public/
│   └── src/
│       ├── components/
│       │   ├── Navbar.js
│       │   ├── TaskCard.js
│       │   ├── StatsBar.js
│       │   └── Loader.js
│       ├── pages/
│       │   ├── Dashboard.js
│       │   ├── AddTask.js
│       │   ├── Login.js
│       │   └── Register.js
│       ├── services/
│       │   └── api.js
│       ├── context/
│       │   ├── AuthContext.js
│       │   └── ThemeContext.js
│       └── App.js / App.css
└── backend/
    ├── config/
    │   └── db.js
    ├── controllers/
    │   ├── taskController.js
    │   └── authController.js
    ├── middleware/
    │   ├── authMiddleware.js
    │   └── errorMiddleware.js
    ├── models/
    │   ├── Task.js
    │   └── User.js
    ├── routes/
    │   ├── taskRoutes.js
    │   └── authRoutes.js
    └── server.js
```

---

## ⚙️ Setup & Installation

### Prerequisites
- Node.js v18+
- MongoDB (local or MongoDB Atlas)

### 1. Clone the Repository
```bash
git clone https://github.com/YOUR_USERNAME/taskflow-o2h.git
cd taskflow-o2h
```

### 2. Backend Setup
```bash
cd backend
npm install
```

Create `.env` file in `/backend`:
```
PORT=5000
MONGO_URI=mongodb://localhost:27017/taskmanager
JWT_SECRET=your_secret_key_here
NODE_ENV=development
```

Start the backend:
```bash
npm run dev       # development (nodemon)
npm start         # production
```

### 3. Frontend Setup
```bash
cd ../frontend
npm install
npm start
```

App runs at: `http://localhost:3000`  
API runs at: `http://localhost:5000`

---

## 📡 API Documentation

### Base URL: `http://localhost:5000/api`

---

### 🔐 Auth Endpoints

#### `POST /auth/register`
Register a new user.

**Request Body:**
```json
{
  "name": "John Doe",
  "email": "john@example.com",
  "password": "secret123"
}
```

**Response:**
```json
{
  "success": true,
  "token": "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9...",
  "user": { "id": "...", "name": "John Doe", "email": "john@example.com" }
}
```

---

#### `POST /auth/login`
Login with credentials.

**Request Body:**
```json
{ "email": "john@example.com", "password": "secret123" }
```

---

### 📋 Task Endpoints

#### `GET /tasks`
Get all tasks with filtering, search, pagination, and sort.

**Query Parameters:**
| Param | Type | Example | Description |
|---|---|---|---|
| status | string | `Pending` | Filter by status |
| search | string | `login` | Search by title |
| page | number | `1` | Page number |
| limit | number | `6` | Items per page |
| sort | string | `-createdAt` | Sort field |

**Response:**
```json
{
  "success": true,
  "tasks": [...],
  "stats": { "total": 12, "pending": 4, "inProgress": 3, "completed": 5 },
  "pagination": { "total": 12, "page": 1, "pages": 2, "limit": 6 }
}
```

---

#### `POST /tasks`
Create a new task.

**Request Body:**
```json
{
  "title": "Build Login Page",
  "description": "Create a responsive login page with validation",
  "status": "Pending"
}
```

---

#### `PUT /tasks/:id`
Update a task (status or other fields).

**Request Body:**
```json
{ "status": "Completed" }
```

---

#### `DELETE /tasks/:id`
Delete a task by ID.

**Response:**
```json
{ "success": true, "message": "Task deleted successfully" }
```

---

## 🗄️ Database Schema

### Task Collection
| Field | Type | Description |
|---|---|---|
| `_id` | ObjectId | Auto-generated ID |
| `title` | String (required) | Task title (max 100 chars) |
| `description` | String (required) | Min 20 characters |
| `status` | String (enum) | Pending / In Progress / Completed |
| `createdAt` | Timestamp | Auto-set |
| `updatedAt` | Timestamp | Auto-set |

### User Collection
| Field | Type | Description |
|---|---|---|
| `_id` | ObjectId | Auto-generated |
| `name` | String | Full name |
| `email` | String (unique) | Login email |
| `password` | String (hashed) | bcrypt hashed |

---

## 🧩 Assumptions Made

1. Auth is optional for the base assessment; implemented as a bonus feature.
2. Tasks are global (not user-scoped) to simplify demo.
3. MongoDB is used instead of MySQL for easier local setup.
4. Status values are: `Pending`, `In Progress`, `Completed`.
5. Task description minimum of 20 characters is validated on both frontend and backend.
6. Pagination defaults to 6 items per page.

---

## 📝 Git Commit Log (Example)
```
Initial project setup
Added MongoDB connection and Task model
Implemented task CRUD APIs (GET, POST, PUT, DELETE)
Added JWT authentication (register/login)
Created React project structure with routing
Built Dashboard page with task cards
Implemented AddTask form with validation
Integrated frontend with backend via Axios
Added dark mode toggle and responsive design
Added search, filter, pagination, and sorting
Added dashboard statistics (StatsBar)
Updated README with full API documentation
```

---

## 👨‍💻 Author

**[Your Name]**  
o2h Full Stack Developer Assessment  
Submitted: [Date]
