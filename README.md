# 💰 Expense Management System

<div align="center">

![Java](https://img.shields.io/badge/Java-17-orange?style=for-the-badge&logo=openjdk)
![Spring Boot](https://img.shields.io/badge/Spring_Boot-3.x-6DB33F?style=for-the-badge&logo=springboot)
![React](https://img.shields.io/badge/React-19-61DAFB?style=for-the-badge&logo=react)
![MySQL](https://img.shields.io/badge/MySQL-4479A1?style=for-the-badge&logo=mysql)
![JWT](https://img.shields.io/badge/JWT-Authentication-black?style=for-the-badge)
![Tailwind CSS](https://img.shields.io/badge/TailwindCSS-38BDF8?style=for-the-badge&logo=tailwindcss)

A modern **Full Stack Expense Management System** built using **Spring Boot, React, JWT Authentication, and MySQL**.

Manage your personal finances with secure authentication, category management, transaction tracking, dashboard analytics, and profile management.

⭐ If you like this project, don't forget to star the repository!

</div>

---

# 📸 Screenshots

## 🔐 Login

![Login](screenshots/login.png)

---

## 📝 Register

![Register](screenshots/register.png)

---

## 📊 Dashboard

![Dashboard](screenshots/dashboard.png)

---

## 📂 Categories

![Categories](screenshots/categorys.png)

---

## 💸 Transactions

![Transactions](screenshots/transactions.png)

---

## 👤 Profile

![Profile](screenshots/profile.png)

---

## ⚙️ Settings

![Settings](screenshots/setting.png)

---

# ✨ Features

- 🔐 JWT Authentication & Authorization
- 👤 User Registration & Login
- 📊 Dashboard Analytics
- 💰 Income & Expense Tracking
- 📂 Category Management
- 🔍 Search Transactions
- 📅 Filter Transactions
- 👤 Profile Management
- 🔒 Spring Security
- 📱 Fully Responsive UI
- 🎨 Modern User Interface

---

# 🛠 Tech Stack

## Frontend

- React.js
- Vite
- Tailwind CSS
- Axios
- React Router DOM
- React Icons

## Backend

- Java 17
- Spring Boot
- Spring Security
- Spring Data JPA
- Hibernate
- JWT Authentication
- Maven

## Database

- MySQL

---

# 📂 Project Structure

```
Expense-Management-System
│
├── backend
│   └── moneymanagement
│
├── frontend
│
├── screenshots
│
├── database
│
├── postman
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
cd backend/moneymanagement

mvn clean install

mvn spring-boot:run
```

Backend runs at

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

Frontend runs at

```
http://localhost:5173
```

---

# 🔐 Authentication

This application uses

- JWT Authentication
- Spring Security
- BCrypt Password Encryption

Protected APIs require

```
Authorization: Bearer <JWT_TOKEN>
```

---

# 📡 REST API

## Authentication

| Method | Endpoint |
|---------|----------|
| POST | /api/auth/register |
| POST | /api/auth/login |

---

## Categories

| Method | Endpoint |
|---------|----------|
| GET | /api/categories |
| POST | /api/categories |
| PUT | /api/categories/{id} |
| DELETE | /api/categories/{id} |

---

## Transactions

| Method | Endpoint |
|---------|----------|
| GET | /api/transactions |
| POST | /api/transactions |
| PUT | /api/transactions/{id} |
| DELETE | /api/transactions/{id} |

---

## Profile

| Method | Endpoint |
|---------|----------|
| GET | /api/profile |
| PUT | /api/profile |

---

# 📊 Dashboard

Dashboard includes

- Total Income
- Total Expense
- Current Balance
- Latest Transactions
- Expense Analytics

---

# 🔒 Security Features

- JWT Authentication
- Spring Security
- BCrypt Password Encryption
- Protected REST APIs
- Stateless Authentication

---

# 📈 Future Improvements

- PDF Report Export
- Excel Export
- Email Notifications
- Monthly Reports
- Budget Planner
- Dark Mode
- Multi Currency Support
- Admin Dashboard

---

# 🌐 Live Demo

### Frontend

Coming Soon

### Backend API

Coming Soon

---

# 📬 Contact

**Mohit Nath**

💼 Java Full Stack Developer

GitHub

https://github.com/dev-mohit-goswami

LinkedIn

https://www.linkedin.com/in/your-linkedin-profile

Email

mohitgoswami885031@gmail.com

---

# 🤝 Contributing

Contributions are welcome!

1. Fork the repository
2. Create your feature branch

```bash
git checkout -b feature/NewFeature
```

3. Commit your changes

```bash
git commit -m "Add new feature"
```

4. Push your branch

```bash
git push origin feature/NewFeature
```

5. Open a Pull Request

---

# ⭐ Show Your Support

If you found this project helpful,

⭐ Star this repository

🍴 Fork this repository

📢 Share it with others

---

# 📄 License

This project is licensed under the MIT License.

---

<div align="center">

Made with ❤️ by **Mohit Nath**

</div>
