# SyncSphere 🎓

A collaborative event planning and productivity platform built for college students.

SyncSphere helps students discover events, manage study sessions, share resources, track expenses, and chat – all in one place.

[![MIT License](https://img.shields.io/badge/license-MIT-green.svg)](LICENSE)

---

## ✨ Features

- 🔐 **Authentication & Roles**
  - JWT-based login & registration
  - Roles: `admin`, `student`
  - Default seed users (admin + demo students)

- 📅 **Event Management**
  - Create, edit, delete campus events
  - View upcoming events in a dashboard-style UI
  - Event details with date, time, description, tags

- 📚 **Study & Resources**
  - Study session tracking
  - Resource sharing (links, notes, materials)
  - Organized by category

- 💸 **Expense Tracking**
  - Track shared expenses for events or groups
  - Basic expense records with amounts and metadata

- 💬 **Real-time Chat**
  - Socket.IO-powered chat
  - Messages stored in MongoDB

- 👤 **Profile & Admin**
  - Profile routes for user details
  - Admin routes for managing users/events/resources

- 📂 **File Uploads**
  - File upload API using Multer
  - Configurable upload directory via environment variable

---

## 🏗 Tech Stack

**Frontend (client)**  
- React 18  
- Vite  
- React Router  
- Chart.js + react-chartjs-2 (for charts)  
- Socket.IO Client  

**Backend (server)**  
- Node.js + Express  
- MongoDB + Mongoose  
- JWT (jsonwebtoken)  
- Socket.IO  
- Multer (file uploads)  
- express-validator  
- bcryptjs  

---

## 📁 Project Structure

```bash
syncsphere/
  client/                 # React + Vite frontend
    src/
      components/
      pages/
      ...
    package.json
    vite.config.js        # Proxies /api → http://localhost:5001 in dev

  server/                 # Node + Express backend
    models/
      User.js
      Event.js
      Resource.js
      Expense.js
      StudySession.js
      Message.js
    routes/
      auth.js
      events.js
      resources.js
      study.js
      expenses.js
      profile.js
      admin.js
      uploads.js
      chat.js
    server.js             # Express + Socket.IO + MongoDB connection
    package.json
    .env.example          # (recommended to create)

  .gitignore
  README.md
  LICENSE

