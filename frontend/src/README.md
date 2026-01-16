# Full Stack Developer Assignment – Frontend Migration

## 📌 Overview

This project is a frontend migration assignment where the existing application frontend was migrated to **React** while keeping the **backend logic and database structure completely unchanged**, as required.

The goal of this task was to demonstrate:
- Frontend architecture skills
- Clean migration approach
- Production-ready UI
- Correct integration with an existing backend

---

## 🛠️ Tech Stack

### Frontend
- **React (Vite)**
- **Tailwind CSS**
- React Router
- Axios

### Backend (Unchanged)
- **Bun**
- **Hono**
- SQLite (file-based database)
- Session-based authentication
- SMTP email sending logic

---

## 🧱 Architecture & Design Decisions

- The backend was **not modified at all** (as per assignment instructions).
- All authentication and business logic remain server-side.
- Frontend responsibilities are limited to:
  - UI rendering
  - API consumption
  - Client-side routing
- A **Layout component** is used to provide a consistent navigation and full-width layout.
- **Protected routes** ensure authenticated access to core features.
- Tailwind CSS was chosen for:
  - Rapid UI development
  - Clean, modern design
  - Responsive layouts without extra libraries

---

## 🔁 What Was Migrated

- Static / server-rendered frontend → **React SPA**
- Authentication pages (Login / Register)
- Dashboard
- SMTP Configuration UI
- Send Email Campaign UI

---

## 🚫 What Was NOT Changed (Important)

- Backend routes
- Backend logic
- Database schema
- Authentication mechanism
- SMTP handling logic

This ensures the migration respects existing production constraints.

---

## ✨ Features Implemented

### 🔐 Authentication
- User registration
- User login
- Session-based authentication
- Protected routes

### 📧 SMTP Configuration
- Add SMTP configuration
- Set default SMTP
- Test SMTP connection
- Delete SMTP configuration
- User-specific SMTP settings

### 📤 Send Email Campaign
- Select SMTP configuration
- Upload Excel file with contacts
- Send bulk email campaigns
- User feedback for success & errors

---

## ▶️ Setup Instructions

### Backend
```bash
bun install
bun run dev
