# 🌍 ExploreEase — Travel Package Booking Website

**ExploreEase** is a full-stack **Travel Package Booking Website** built using a **static frontend (HTML, CSS, JavaScript)** and a **Node.js + Express backend**, containerized with **Docker** and connected to **MongoDB Atlas (Cloud Database)**.

This project demonstrates **full-stack development + basic DevOps practices** using Docker and GitHub.

---

## 🚀 Tech Stack

### Frontend
- HTML
- CSS
- JavaScript  
- Served via **NGINX (Docker container)**

### Backend
- Node.js
- Express.js
- MongoDB Atlas (Cloud)
- Mongoose
- JWT Authentication

### DevOps / Tools
- Docker
- Docker Compose
- GitHub
- VS Code

---

## 📦 Project Structure

```
TRAVE-PACKAGE-WEBSITE/
│
├── frontend/
│   ├── css/
│   ├── js/
│   ├── images/
│   ├── index.html
│   ├── login.html
│   ├── admin.html
│   ├── packages.html
│   ├── mybookings.html
│   ├── payment.html
│   └── Dockerfile
│
├── backend/
│   ├── models/
│   │   ├── User.js
│   │   └── Booking.js
│   ├── server.js
│   ├── package.json
│   ├── .env
│   └── Dockerfile
│
├── docker-compose.yml
├── .gitignore
└── README.md
```

---

## ⚙️ Prerequisites

| Software | Required |
|--------|----------|
| Docker Desktop | ✅ Yes |
| Node.js | ❌ Not required (Docker handles it) |
| MongoDB Compass | ❌ Not required (Atlas used) |
| VS Code | Recommended |

---

## 🐳 Running the Project (Docker – Recommended)

### 1️⃣ Clone the repository
```bash
git clone https://github.com/<your-username>/travel-package-website.git
cd travel-package-website
```

---

### 2️⃣ Create `.env` file (Backend)

Inside `backend/.env`:

```env
MONGO_URI=mongodb+srv://<username>:<password>@<cluster>.mongodb.net/travelDB
JWT_SECRET=admin123
ADMIN_EMAIL=admin@gmail.com
```

⚠️ **Do NOT commit this file to GitHub**

---

### 3️⃣ Start the application
```bash
docker compose up --build
```

---

### 4️⃣ Access the application

| Service | URL |
|------|----|
| Frontend | http://localhost:3000 |
| Backend API | http://localhost:5000 |

---

## 🔐 Authentication & Roles

### 👤 Normal Users
- Can register and login
- Can book travel packages
- Can view **only their own bookings**

### 🧑‍💼 Admin User
- Can view **all users**
- Can view **all bookings**

---

## 🧑‍💼 Admin Account Setup (MongoDB Atlas)

Insert this document into the **users** collection:

```json
{
  "name": "Admin",
  "email": "admin@gmail.com",
  "password": "admin123",
  "isAdmin": true
}
```

---

## ✅ Features

- User Registration & Login (JWT based)
- Role-based access (Admin / User)
- Travel Package Booking System
- Payment Simulation Page
- My Bookings (User specific)
- Admin Dashboard (All users & bookings)
- Dockerized Frontend & Backend
- Cloud Database (MongoDB Atlas)

---

## 🧠 What This Project Demonstrates

- Full-stack web development
- REST API design
- JWT authentication
- Docker containerization
- Multi-container orchestration using Docker Compose
- Cloud database integration
- GitHub version control

---

## ✨ Author
**Bhargav**

---

✈️ *Enjoy exploring ExploreEase — where journeys begin!*
