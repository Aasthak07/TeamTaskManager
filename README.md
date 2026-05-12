# Team Task Manager (Full-Stack)

A comprehensive role-based project and task management system built to streamline team collaboration. This project was developed as a full-stack assessment using the MERN stack (MongoDB, Express, React/Next.js, Node.js).

## 🚀 Key Features

### 🔐 Authentication & RBAC
- **Multi-Role Access**: Dedicated dashboards and permissions for **Admins** and **Team Members**.
- **Secure Login**: JWT-based authentication with protected routes.

### 📊 Admin Capabilities
- **Project Management**: Create and oversee multiple projects.
- **User Management**: Centralized panel to view all registered team members.
- **Task Delegation**: Assign tasks to specific users with priority levels, descriptions, and deadlines.
- **Global Overview**: Real-time stats on completed, pending, and overdue tasks across all projects.

### 💻 User Workspace
- **Personalized Dashboard**: Users see only the tasks assigned to them or relevant to their projects.
- **File Submission**: Direct upload of project files (.zip, etc.) to tasks.
- **Auto-Status Sync**: Tasks automatically transition to "Completed" upon file submission.

## 🛠️ Tech Stack

- **Frontend**: Next.js 14, Tailwind CSS, Lucide Icons, Axios.
- **Backend**: Node.js, Express.js.
- **Database**: MongoDB Atlas (NoSQL).
- **Authentication**: JSON Web Tokens (JWT).
- **File Handling**: Multer (for secure file uploads).

## 📂 Project Structure

```text
TeamTaskManager/
├── backend/            # Express.js Server
│   ├── models/         # MongoDB Schemas (User, Project, Task)
│   ├── routes/         # REST API Endpoints
│   ├── middleware/     # Auth & Role-based guards
│   └── uploads/        # Storage for submitted project files
└── frontend/           # Next.js Application
    ├── src/app/        # App Router (Pages & Layouts)
    ├── src/components/ # Reusable UI Components
    └── src/context/    # Auth State Management
```

## ⚙️ Installation & Setup

1. **Clone the Repository**
2. **Backend Setup**:
   - `cd backend`
   - `npm install`
   - Create a `.env` file with `MONGODB_URI`, `JWT_SECRET`, and `PORT`.
   - `npm run dev`
3. **Frontend Setup**:
   - `cd frontend`
   - `npm install`
   - `npm run dev`

## 🌐 Deployment

This project is configured for deployment on **Railway**.
- **Backend**: Ensure `MONGODB_URI` and `JWT_SECRET` are set in Railway variables.
- **Frontend**: Update the API base URL to point to the deployed backend.

---
*Developed for the Team Task Manager Full-Stack Assessment.*
