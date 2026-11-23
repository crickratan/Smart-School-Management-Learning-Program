# 🏫 School Portal & Management System

![Node.js](https://img.shields.io/badge/Node.js-339933?style=for-the-badge&logo=nodedotjs&logoColor=white)
![Express.js](https://img.shields.io/badge/Express.js-000000?style=for-the-badge&logo=express&logoColor=white)
![MySQL](https://img.shields.io/badge/MySQL-4479A1?style=for-the-badge&logo=mysql&logoColor=white)
![Bootstrap](https://img.shields.io/badge/Bootstrap-7952B3?style=for-the-badge&logo=bootstrap&logoColor=white)
![JavaScript](https://img.shields.io/badge/JavaScript-F7DF1E?style=for-the-badge&logo=javascript&logoColor=black)
![Figma](https://img.shields.io/badge/Figma-F24E1E?style=for-the-badge&logo=figma&logoColor=white)

A unified, full-stack **School Management and Learning Portal** designed to digitize academic, administrative, and communication workflows for schools. Built collaboratively by a 10-member engineering team, the platform provides tailored, role-based dashboards for **Students, Teachers, Parents, and Administrators**.

---

## 📋 Table of Contents

- [Project Overview](#-project-overview)
- [Key Features & Modules](#-key-features--modules)
- [User Roles & Access Control](#-user-roles--access-control)
- [Tech Stack](#-tech-stack)
- [Project Structure](#-project-structure)
- [Getting Started](#-getting-started)
- [Team & Role Allocation](#-team--role-allocation)
- [Git & Contribution Workflow](#-git--contribution-workflow)
- [License](#-license)

---

## 🌟 Project Overview

Managing school operations across disconnected tools often leads to communication gaps and administrative overhead. The **School Portal & Management System** solves this by bringing public school information, online admissions, fee payments, digital learning resources, two-tier doubt resolution, parent engagement, attendance tracking, and online examinations into a single cohesive web application.

---

## 🚀 Key Features & Modules

### 1. Public School Website & UI/UX System
- Responsive public landing pages featuring school overview, admission guidelines, faculty profiles, and a campus photo gallery.
- Unified design system built in **Figma** ensuring visual consistency, typography, and smooth navigation across all portals.

### 2. Online Admissions & Fee Payment Gateway
- Digital admission forms with document upload support and student enrollment management.
- Secure online fee checkout integrated via a **Payment API** with automated digital receipt generation.

### 3. Digital Learning Module
- Centralized repository for recorded video lectures, subject-wise class notes, and downloadable study materials.
- Interactive media player, subject filters, and a distraction-free reading interface for revision.

### 4. Two-Tier Doubt Resolution System
- **Student-Only Peer Forum:** Collaborative space for students to post academic questions, filter by subject/chapter, reply to classmates, and upvote helpful answers.
- **Teacher Communication Portal:** Dedicated teacher doubt board and 1-on-1 private student-teacher messaging to route academic queries to subject faculty and track resolution status.

### 5. Parent Portal
- Dedicated parent dashboard providing real-time digital circular notices and holistic student progress updates.
- Online **Parent-Teacher Meeting (PTM)** scheduling and slot booking system.

### 6. Attendance & Leave Management System
- Digital daily attendance register for teachers and online leave application workflow for students.
- Automated monthly attendance analytics, percentage calculators, and automated shortage alerts when attendance drops below required thresholds.

### 7. Online Examination, Results & Achievements
- Timed online quizzes and exams with automatic submission upon timer expiration.
- Automated grading engine, digital report card generation, and student achievement badges.

### 8. Core Security & Authentication
- Relational database architecture in **MySQL** with encrypted password storage.
- Secure login via **JWT / Session Authentication** and strict **Role-Based Access Control (RBAC)**.

---

## 👥 User Roles & Access Control

| Role | Dashboard Capabilities |
| :--- | :--- |
| **Admin** | Manage admissions, fee payments, users, notices, and overall system data. |
| **Teacher** | Mark daily attendance, upload study materials, resolve student doubts, conduct exams, and manage PTM slots. |
| **Student** | Access video lectures & notes, participate in peer forums, message teachers, apply for leave, take online exams, and view report cards/badges. |
| **Parent** | View digital notices, track child's attendance and academic progress, receive alerts, and book PTM slots. |

---

## 🛠️ Tech Stack

- **Frontend:** HTML5, CSS3, JavaScript (ES6+), Bootstrap
- **UI/UX Design:** Figma
- **Backend:** Node.js, Express.js
- **Database:** MySQL
- **Integrations & Auth:** Payment Gateway API, JWT / Session Authentication
- **Testing & Version Control:** Git, GitHub, Postman

---

## 📂 Project Structure

```text
school-portal-management-system/
├── config/                  # Database connection & environment configuration
├── controllers/             # Business logic for each module
├── middleware/              # Authentication (JWT/Session) & Role-Based Access Control
├── models/                  # MySQL queries and schema definitions
├── routes/                  # Express API route handlers
│   ├── admissions.js        # Admissions & Payment Gateway routes
│   ├── attendance.js        # Attendance & Leave management routes
│   ├── auth.js              # Login & RBAC routes
│   ├── exams.js             # Online exams & results routes
│   ├── forums.js            # Student discussion & Teacher communication routes
│   ├── learning.js          # Learning module routes
│   └── parent.js            # Parent portal & PTM routes
├── public/                  # Frontend static files (HTML, CSS, Bootstrap, JS, Assets)
├── database/                # SQL schema and seed scripts
├── .env.example             # Sample environment variables
├── server.js                # Main application entry point
├── package.json             # Project dependencies and scripts
└── README.md
```

---

## ⚙️ Getting Started

### Prerequisites
Make sure you have the following installed on your machine:
- [Node.js](https://nodejs.org/) (v18 or higher)
- [MySQL](https://www.mysql.com/) (v8.0 or higher)
- [Git](https://git-scm.com/)

### Installation

1. **Clone the repository**
   ```bash
   git clone https://github.com/<your-username>/<your-repo-name>.git
   cd <your-repo-name>
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **Configure environment variables**
   Create a `.env` file in the root directory and configure your credentials:
   ```env
   PORT=3000
   DB_HOST=localhost
   DB_USER=root
   DB_PASSWORD=your_mysql_password
   DB_NAME=school_portal_db
   JWT_SECRET=your_super_secret_key
   PAYMENT_API_KEY=your_payment_gateway_key
   PAYMENT_API_SECRET=your_payment_gateway_secret
   ```

4. **Set up the MySQL Database**
   - Create a database named `school_portal_db` in MySQL.
   - Import the schema file located in the `database/` folder:
     ```bash
     mysql -u root -p school_portal_db < database/schema.sql
     ```

5. **Run the application**
   ```bash
   # Development mode
   npm run dev

   # Production mode
   npm start
   ```
   Open `http://localhost:3000` in your browser to access the portal.

---

## 👨‍💻 Team & Role Allocation

This project is developed by a 10-member engineering team with clear module ownership:

| # | Member | Assigned Role | Main Responsibilities | Technologies |
| :---: | :--- | :--- | :--- | :--- |
| **1** | **Ratnakar** *(Team Leader)* | Project Manager, Payment Gateway & Admissions Developer | Project coordination, system architecture, online fee payment gateway, automated receipts, and online admission & student enrollment system | Node.js, Express.js, Payment API, MySQL, JS |
| **2** | **Riva** | Learning Module Developer | Video lectures, downloadable notes, study material repository, and subject-wise content organization | HTML, CSS, JavaScript |
| **3** | **Rishi** | Student Discussion Developer | Student-only peer doubt forum, topic threads, subject/chapter filters, upvoting answers, and peer collaboration tools | HTML, CSS, JS, Node.js |
| **4** | **Lakxhyaa** | Teacher Communication Developer | Teacher doubt resolution forum, 1-on-1 student-teacher messaging, and academic query tracking | HTML, CSS, JS, Express.js |
| **5** | **Ishan** | Parent Portal Developer | Parent dashboard, digital circular notices, PTM scheduling, and student progress alerts | HTML, CSS, JS, Express.js |
| **6** | **JEE** | Attendance & Leave System Developer | Daily class attendance marking, student leave applications, monthly attendance analytics, and shortage alerts | JavaScript, Node.js, MySQL |
| **7** | **100mil** | Examination & Results Developer | Timed online quizzes/exams with auto-submission, automated grading, report card generation, and student achievement badges | HTML, CSS, JS, Node.js, MySQL |
| **8** | **Kanishkaa** | UI/UX & Public Website Developer | Overall UI/UX wireframing, design consistency, responsive public pages, photo gallery, faculty profiles, and school info layout | Figma, HTML, CSS, Bootstrap, JS |
| **9** | **Nakul Soni** | Backend & Database Developer | Core relational database schema, user login, JWT/session authentication, password security, and role-based access control | Node.js, Express.js, MySQL |
| **10** | **Siddharth** | Integration & QA Testing Developer | Connecting frontend & backend modules, Git repository management, branch merges, API testing, bug fixing, and live deployment | Git, GitHub, JavaScript, Postman / API Testing |

---

## 🔀 Git & Contribution Workflow

To keep our 10-member codebase clean and conflict-free (managed by **Siddharth - Integration & QA**):

1. **Always pull the latest changes** from `main` before starting work:
   ```bash
   git checkout main
   git pull origin main
   ```
2. **Create a feature branch** named after your module:
   ```bash
   git checkout -b feature/<module-name>
   ```
3. **Commit with clear messages**:
   ```bash
   git commit -m "feat(attendance): add monthly shortage alert calculation"
   ```
4. **Push your branch and open a Pull Request (PR)** targeting `main` for review, API testing, and merge.

---

## 📄 License

This project is developed for academic and educational purposes. Feel free to add a license (e.g., [MIT License](LICENSE)) as needed.