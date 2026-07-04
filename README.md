# 💰 Expense Management System

<div align="center">

![Java](https://img.shields.io/badge/Java-17-orange?style=for-the-badge&logo=openjdk)
![Spring Boot](https://img.shields.io/badge/Spring_Boot-3.x-brightgreen?style=for-the-badge&logo=springboot)
![React](https://img.shields.io/badge/React-19-61DAFB?style=for-the-badge&logo=react)
![MySQL](https://img.shields.io/badge/MySQL-Database-blue?style=for-the-badge&logo=mysql)
![JWT](https://img.shields.io/badge/JWT-Authentication-black?style=for-the-badge)
![Tailwind CSS](https://img.shields.io/badge/TailwindCSS-UI-38BDF8?style=for-the-badge&logo=tailwindcss)

A modern **Full Stack Expense Management System** built with **Spring Boot, React, JWT Authentication, and MySQL**.

Track income, expenses, categories, and financial insights with a secure and responsive dashboard.

</div>

---

# ✨ Features

✅ User Registration & Login

✅ JWT Authentication & Authorization

✅ Secure REST APIs

✅ Dashboard Analytics

✅ Income & Expense Tracking

✅ Category Management

✅ Transaction Filtering

✅ Search Transactions

✅ User Profile Management

✅ Responsive UI

✅ Modern Dashboard Design

---

# 🖼️ Screenshots

## Login

> Add screenshot here

## Dashboard

> Add screenshot here

## Transactions

> Add screenshot here

## Categories

> Add screenshot here

## Profile

> Add screenshot here

---

# 🛠️ Tech Stack

## Frontend

- React.js
- Vite
- Tailwind CSS
- Axios
- React Router
- React Icons

## Backend

- Java 17
- Spring Boot
- Spring Security
- JWT Authentication
- Spring Data JPA
- Hibernate
- Maven

## Database

- MySQL

---

# 📂 Project Structure

```
Expense-Management-System
│
├── backend
│
├── frontend
│
├── database
│
├── postman
│
├── screenshots
│
└── README.md
```

---

# 🚀 Installation

## Clone Repository

```bash
git clone https://github.com/dev-mohit-goswami/Expense-Management-System.git
```

---

## Backend

```bash
cd backend

mvn clean install

mvn spring-boot:run
```

Runs on

```
http://localhost:8080
```

---

## Frontend

```bash
cd frontend

npm install

npm run dev
```

Runs on

```
http://localhost:5173
```

---

# 🔐 Authentication

The application uses

- JWT Token Authentication
- Spring Security
- Password Encryption (BCrypt)

Protected APIs require:

```
Authorization

Bearer <JWT_TOKEN>
```

---

# 📡 REST API

| Method | Endpoint |
|---------|----------|
| POST | /api/auth/register |
| POST | /api/auth/login |
| GET | /api/profile |
| PUT | /api/profile |
| GET | /api/categories |
| POST | /api/categories |
| PUT | /api/categories/{id} |
| DELETE | /api/categories/{id} |
| GET | /api/transactions |
| POST | /api/transactions |
| PUT | /api/transactions/{id} |
| DELETE | /api/transactions/{id} |

---

# 📊 Dashboard

✔ Total Income

✔ Total Expense

✔ Balance

✔ Latest Transactions

✔ Charts

---

# 🔒 Security

- JWT Authentication
- BCrypt Password Encryption
- Spring Security
- Protected REST APIs
- Stateless Authentication

---

# 📦 Future Improvements

- Export PDF Reports
- Email Notifications
- Monthly Reports
- Dark Mode
- Budget Planning
- Multi Currency Support
- Admin Panel

---

# 👨‍💻 Author

### Mohit Nath

Java Full Stack Developer

GitHub

https://github.com/dev-mohit-goswami

LinkedIn

(Add your LinkedIn Profile)

---

# ⭐ Support

If you like this project,

⭐ Star this repository

🍴 Fork it

🛠️ Contribute

---

# 📜 License

This project is licensed under the MIT License.
