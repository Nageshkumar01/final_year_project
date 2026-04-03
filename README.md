# 🏥 MediCare – Doctor Appointment Booking System

## 📌 Project Overview

MediCare is a full-stack web application built using the **MERN stack** that allows users to easily book doctor appointments online.
The system provides a seamless interface for patients, doctors, and admins to manage healthcare interactions efficiently.

---

## 🚀 Features

### 👤 User Features

* User Registration & Login
* Browse Doctors
* Book Appointments
* View Appointment History

### 🩺 Doctor Features

* View Booked Appointments
* Manage Availability

### 🛠 Admin Features

* Add / Remove Doctors
* Manage Users
* Monitor Appointments

---

## 🧑‍💻 Tech Stack

### 🔹 Frontend

* React.js (Vite)
* Redux Toolkit
* Bootstrap / CSS

### 🔹 Backend

* Node.js
* Express.js

### 🔹 Database

* MongoDB (Mongoose)

---

## 📁 Project Structure

```
server-with-client/
│
├── ckient/              # React Frontend (Vite)
│   ├── src/
│   ├── public/
│   └── package.json
│
├── config/              # Database configuration
├── controllers/         # API logic
├── middlewares/         # Authentication middleware
├── models/              # MongoDB schemas
├── routes/              # API routes
│
├── .env
├── server.js
├── package.json
```

---

## ⚙️ Installation & Setup

### 1️⃣ Clone Repository

```bash
git clone https://github.com/Nageshkumar01/final_year_project.git
cd server-with-client
```

---

### 2️⃣ Install Backend Dependencies

```bash
npm install
```

---

### 3️⃣ Install Frontend Dependencies

```bash
cd ckient
npm install
```

---

### 4️⃣ Setup Environment Variables

Create `.env` file in root folder:

```
PORT=8080
MONGO_URI=your_mongodb_connection
JWT_SECRET=your_secret_key
```

---

### 5️⃣ Run the Project

#### ▶️ Start Backend

```bash
npm run server
```

#### ▶️ Start Frontend

```bash
cd ckient
npm run dev
```

---

## 🌐 Application URLs

* Frontend: http://localhost:5173/
* Backend API: http://localhost:8080/

---

## 📡 API Endpoints (Sample)

* POST `/api/v1/user/login`
* POST `/api/v1/user/register`
* GET `/api/v1/doctors`
* POST `/api/v1/appointments`

---

## ⚠️ Current Challenges

* Limited dataset for healthcare AI module
* Appointment booking depends on backend availability
* Data handling can be improved for scalability

---

## 🔮 Future Enhancements

* AI-based doctor recommendation system
* Ethical AI integration for healthcare decisions
* Online payment integration
* Real-time appointment tracking

---

## 👨‍🎓 Authors

* Nagesh Kumar
* Tanishq Yadav
* Namgyal Dorjey

Final Year Project
Puducherry Technological University

---

## 📜 License

This project is developed for academic purposes only.
