# ParentTeacher Connect – School Communication & Collaboration Portal

A complete frontend-only React + Vite web application featuring Parent, Teacher, and Admin roles with simulated RBAC, shared `localStorage` persistence, dashboards, messaging, academic progress, attendance, fee management, events, meeting scheduler, homework, behavior tracking, photo gallery, notifications, dark mode, and CSV/printable reports.

## How to Run in VS Code
1. Extract this ZIP and open the `ParentTeacherConnect` folder in VS Code.
2. Open the terminal (`Ctrl + ~`) and run:
   ```bash
   npm install
   npm run dev
   ```
3. Open the local URL shown in the terminal (usually `http://localhost:5173`).

## Demo Accounts (Frontend-Only Simulated RBAC)
- **Admin:** `admin@school.edu` / `admin123`
- **Teacher:** `teacher@school.edu` / `teacher123`
- **Parent:** `parent@school.edu` / `parent123`

> **Note:** Authentication, authorization, payments, and email notifications are simulated client-side using React Context and `localStorage`. Production-secure auth requires a backend server and database.
