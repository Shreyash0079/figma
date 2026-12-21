# TaskFlow – Full-Stack Task Management App

![TaskFlow Banner](https://img.shields.io/badge/Stack-MERN-6366f1?style=for-the-badge)
![License](https://img.shields.io/badge/License-MIT-green?style=for-the-badge)

A clean, functional task management application built with the MERN stack. TaskFlow lets users register, log in, and manage their personal tasks with priorities, categories, due dates, and status tracking — all behind a JWT-authenticated REST API.

---

## Features

- **Authentication** – Register and log in with JWT tokens stored in localStorage. All API routes are protected.
- **Task CRUD** – Create, read, update, and delete tasks with full form validation on both client and server.
- **Task attributes** – Every task has a title, description, status (Todo / In Progress / Completed), priority (Low / Medium / High), category (Work / Personal / Health / Learning / Other), and an optional due date.
- **Quick status toggle** – Start or complete a task directly from its card without opening the edit modal.
- **Overdue detection** – Tasks past their due date are highlighted in red.
- **Filtering & search** – Filter tasks by status, priority, or category. Live client-side search across title and description.
- **Dashboard** – At-a-glance stats (total, todo, in-progress, completed), an SVG completion ring, and a recent-tasks list.
- **Responsive UI** – Collapsible sidebar on mobile, full sidebar on desktop.

---

## Technologies Used

| Layer     | Technology                              |
|-----------|-----------------------------------------|
| Frontend  | React 19, React Router v7, Axios        |
| UI        | Lucide React icons, React Hot Toast     |
| Backend   | Node.js, Express.js                     |
| Database  | MongoDB, Mongoose ODM                   |
| Auth      | JSON Web Tokens (JWT), bcryptjs         |
| Validation| express-validator (server), inline (client) |
| Dev tools | nodemon, Create React App               |

---

## Application Architecture

```
taskflow/
├── client/                  # React frontend (CRA)
│   └── src/
│       ├── api/             # Axios instance with JWT interceptor
│       ├── components/      # Layout, TaskCard, TaskModal
│       ├── context/         # AuthContext (global auth state)
│       ├── pages/           # LoginPage, RegisterPage, DashboardPage, TasksPage
│       └── utils/           # Color maps, date helpers
│
└── server/                  # Express backend
    ├── controllers/         # authController, taskController
    ├── middleware/           # JWT protect middleware
    ├── models/              # User, Task (Mongoose schemas)
    └── routes/              # /api/auth, /api/tasks
```

**Data flow:**
1. React pages call `api/axios.js` (Axios instance).
2. The Axios request interceptor automatically attaches the JWT from localStorage.
3. Express routes pass requests through the `protect` middleware, then to controllers.
4. Controllers interact with MongoDB via Mongoose models and return JSON.
5. The Axios response interceptor handles global 401 errors (auto-logout + redirect).

---

## Setup & Installation

### Prerequisites
- Node.js ≥ 18
- MongoDB running locally on `mongodb://localhost:27017` **or** a MongoDB Atlas connection string

### 1. Clone the repo

```bash
git clone https://github.com/YOUR_USERNAME/taskflow.git
cd taskflow
```

### 2. Configure the server

```bash
cd server
```

Create a `.env` file (already included for local dev):

```env
PORT=5000
MONGO_URI=mongodb://localhost:27017/taskflow
JWT_SECRET=taskflow_super_secret_jwt_key_2024
NODE_ENV=development
```

Install dependencies:

```bash
npm install
```

### 3. Install client dependencies

```bash
cd ../client
npm install
```

---

## Running the Application

Open **two terminals**:

**Terminal 1 – Backend:**
```bash
cd server
npm run dev       # starts nodemon on port 5000
```

**Terminal 2 – Frontend:**
```bash
cd client
npm start         # starts React dev server on port 3000
```

Then open [http://localhost:3000](http://localhost:3000) in your browser.

### API Health Check
```
GET http://localhost:5000/api/health
```

---

## API Endpoints

| Method | Route                  | Auth | Description                    |
|--------|------------------------|------|--------------------------------|
| POST   | /api/auth/register     | ✗    | Register a new user            |
| POST   | /api/auth/login        | ✗    | Login and receive JWT          |
| GET    | /api/auth/me           | ✓    | Get current user profile       |
| GET    | /api/tasks             | ✓    | Get all tasks (supports filters)|
| GET    | /api/tasks/stats       | ✓    | Get task count statistics      |
| POST   | /api/tasks             | ✓    | Create a new task              |
| PUT    | /api/tasks/:id         | ✓    | Update a task                  |
| DELETE | /api/tasks/:id         | ✓    | Delete a task                  |

Query params for `GET /api/tasks`: `status`, `priority`, `category`, `sortBy`, `order`

---

## Known Limitations

- No email verification on registration.
- No password reset flow.
- Tasks are per-user only — no sharing or collaboration.
- No pagination on the tasks list (acceptable for personal use scale).
- JWT is stored in localStorage (acceptable for this scope; httpOnly cookies would be more secure in production).

---

## AI Development Experience – Code0 Usage

This project was developed with assistance from the **Code0 VS Code Extension** at the following stages:

### 1. Mongoose Schema Design
Used Code0 to generate the initial `Task` and `User` Mongoose schemas. I reviewed the output, added custom validators (regex email check, enum constraints for status/priority/category), and added the `pre('save')` bcrypt hook manually after verifying it was missing from the suggestion.

### 2. JWT Authentication Middleware
Code0 drafted the `protect` middleware. I verified the token decode logic, added the check for a deleted user (`req.user` null guard), and confirmed the error responses returned the correct HTTP status codes (401 vs 403).

### 3. Axios Interceptors
Code0 suggested the structure for the request and response interceptors. I independently verified that the response interceptor correctly cleared both `token` and `user` from localStorage on 401, and confirmed it did not accidentally swallow non-auth errors.

### 4. Dashboard Statistics Aggregation
Code0 proposed using `Promise.all` with four parallel `countDocuments` calls plus a `$group` aggregation for priority breakdown. I validated the aggregation pipeline output format in MongoDB Compass and adjusted the frontend mapping (`inProgress` vs `in-progress`) to match the API response.

### 5. TasksPage Filter Logic
Code0 generated the filter state and `URLSearchParams` construction. I independently verified that the server-side filter correctly scoped every query to `req.user._id`, preventing any cross-user data leakage, and tested it with two separate accounts.

---

## Screenshots

> Add screenshots of Login, Dashboard, and Tasks pages here after running the app.

---

## Author

**Shreyash Pandurang Dongare**  
Built as a technical assessment for Frigga Cloud Labs.
