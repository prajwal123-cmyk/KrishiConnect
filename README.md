# 🌱 KrishiConnect – Farmer to Customer Marketplace

A Full Stack Web Application that connects farmers directly with customers through an online agricultural marketplace. Farmers can manage their products and orders, customers can browse products and place orders, and administrators can manage the platform through an admin dashboard.

---

## 📌 Project Overview

KrishiConnect is designed to simplify the agricultural product-selling process by providing a digital platform where farmers can showcase their products and customers can purchase them directly.

The application provides separate modules for Farmers, Customers, and Administrators with secure authentication and role-based access to protected features.

## 🎯 Project Objectives

- Connect farmers directly with customers.
- Provide farmers with an online platform to sell agricultural products.
- Allow customers to browse products and place orders.
- Simplify product and order management.
- Provide administrators with a centralized management dashboard.
- Improve accessibility and transparency in agricultural commerce.

## ✨ Key Features

### 👨‍🌾 1. Farmer Module

- Farmer Registration and Login
- Secure JWT-based Authentication
- Farmer Dashboard
- Farmer Profile Management
- Add New Products
- My Products Management
- View Customer Orders
- Manage Farmer Orders
- View order details and order status

### 🛒 2. Customer Module

- Customer Registration and Login
- Secure Customer Authentication
- Browse Agricultural Products
- Product Marketplace
- Shopping Cart
- Razorpay Standard Checkout
- Place orders after payment verification
- View My Orders
- View Order Details and Status

### 🛡️ 3. Admin Module

- Admin Login
- Admin Dashboard
- Farmer Management
- Customer Management Interface
- Product Management Interface
- Order Management
- Order Status Management
- Reports Dashboard
- Recent Transactions
- Top Selling Products
- Product Overview
- Admin Profile Settings

**Admin Module Integration Notes:**
- Admin Farmers: Connected to backend APIs.
- Admin Orders: Connected to backend and database.
- Admin Customers: Current interface uses sample/demo data.
- Admin Products: Current interface uses sample/demo data.
- Admin Reports: Report sections are implemented; live database analytics require final verification.
- Admin Settings: Profile details are stored in browser localStorage. Password-change backend integration is pending.

## 💻 Technology Stack

### Frontend
- React.js
- JavaScript
- HTML5
- CSS3
- Vite
- React Router DOM
- Lucide React Icons

### Backend
- Java
- Spring Boot
- Spring Web
- Spring Security
- Spring Data JPA
- Hibernate ORM
- Maven

### Database
- MySQL

### Authentication and Security
- JWT (JSON Web Token)
- Spring Security
- BCrypt Password Hashing
- Role-Based Authorization
- Protected REST APIs

### Development Tools
- Visual Studio Code
- MySQL Workbench
- Postman
- Git
- GitHub
- Node.js
- npm

## 🏗️ System Architecture

The application follows a three-layer architecture:

1. **Presentation Layer:** React.js frontend provides user interfaces for Farmers, Customers, and Admins.
2. **Application Layer:** Java Spring Boot provides REST APIs, business logic, authentication, and authorization.
3. **Database Layer:** MySQL stores application data and supports database operations through Spring Data JPA and Hibernate.

### Application Flow

```text
             USER
               |
               v
       REACT.JS FRONTEND
               |
               v
       REST API REQUESTS
               |
               v
       SPRING BOOT BACKEND
               |
          SPRING SECURITY
               |
          JWT AUTHENTICATION
               |
               v
        SPRING DATA JPA
               |
               v
          MYSQL DATABASE
```

## 📂 Project Structure

```text
krishiconnect-backend/
│
├── README.md
│
├── krishiconnect-backend/
│   ├── src/
│   │   └── main/
│   │       ├── java/
│   │       └── resources/
│   │           └── application.properties
│   └── pom.xml
│
└── krishiconnect-frontend/
    ├── public/
    ├── src/
    │   ├── Pages/
    │   ├── App.jsx
    │   ├── App.css
    │   └── main.jsx
    ├── package.json
    └── vite.config.js
```

*Note: This is a simplified project structure. Actual source folders may contain additional files and packages.*

## 🗄️ Database

**Database Name:** `krishiconnect_db`

The application uses MySQL as its relational database.

Main data entities include:

- Farmers
- Customers
- Products
- Orders

Spring Data JPA and Hibernate are used for database operations and entity management.

## ⚙️ Installation and Setup

### Prerequisites

Install the following software:

- Java Development Kit (JDK)
- Maven
- Node.js and npm
- MySQL Server
- Visual Studio Code
- Git

### 1. Clone the Repository

```bash
git clone https://github.com/YOUR_USERNAME/KrishiConnect.git
cd KrishiConnect
```

Replace `YOUR_USERNAME` with your GitHub username.

### 2. Database Configuration

Create a MySQL database:

```sql
CREATE DATABASE krishiconnect_db;
```

Configure your database connection in the backend's `application.properties` file.

Example configuration:

```properties
spring.datasource.url=jdbc:mysql://localhost:3306/krishiconnect_db
spring.datasource.username=${DB_USERNAME}
spring.datasource.password=${DB_PASSWORD}
```

Configure the required JWT secret and admin credentials securely using environment variables or local configuration.

**Important:** Never upload real database passwords, JWT secrets, or admin credentials to a public repository.

### 3. Run the Backend

Open a terminal:

```bash
cd krishiconnect-backend/krishiconnect-backend
mvn spring-boot:run
```

Backend runs locally on:

```text
https://krishiconnect-0vv3.onrender.com
```

### 4. Run the Frontend

Open another terminal:

```bash
cd krishiconnect-frontend
npm install
npm run dev
```

Frontend runs locally on:

```text
http://localhost:5173
```

### 5. Configure Razorpay Checkout

Set `RAZORPAY_KEY_ID` and `RAZORPAY_KEY_SECRET` in
`krishiconnect-backend/.env` and set `VITE_RAZORPAY_KEY_ID` in
`krishiconnect-frontend/.env`. Example files are provided in each project
directory. The backend loads its local `.env` when started from its project
directory; the frontend reads only the public key ID. Keep the secret out of
frontend configuration and do not commit either `.env` file.

The customer checkout creates a Razorpay order through `POST /api/create-order`,
then verifies the returned payment signature through `POST /api/verify-payment`
before submitting the marketplace orders. A customer login is required.

## 🔐 Security Features

- JWT-based authentication
- Password hashing using BCrypt
- Spring Security integration
- Protected backend endpoints
- Role-based authorization
- CORS configuration

## 🧪 Testing

The application has been manually tested for the following main workflows:

- Farmer registration and login
- Customer registration and login
- Product browsing
- Cart and order placement
- Customer order viewing
- Farmer order viewing
- Admin login
- Admin order viewing and management
- Admin module navigation

Further testing is required for complete database integration, deployment, and production readiness.

## 📸 Project Screenshots

Screenshots of the following pages will be added:

1. Home Page
2. Farmer Login and Registration
3. Farmer Dashboard
4. Add Product Page
5. Customer Marketplace
6. Customer My Orders
7. Admin Login
8. Admin Dashboard
9. Admin Farmers
10. Admin Orders
11. Admin Reports
12. Admin Settings

## 🚀 Future Enhancements

- Complete database integration for all Admin modules
- Delivery Tracking
- Email and SMS Notifications
- Product Reviews and Ratings
- Advanced Search and Filtering
- Cloud Deployment
- Improved Mobile Responsiveness

## 🌍 Deployment Status

The project is currently developed and tested in a local environment.

Public GitHub source-code publication and complete cloud deployment are planned.

## 👨‍💻 Project Information

**Project Name:** KrishiConnect – Farmer to Customer Marketplace

**Project Type:** Full Stack Web Application

**Domain:** Agriculture / E-Commerce

**Frontend:** React.js

**Backend:** Java Spring Boot

**Database:** MySQL

**Authentication:** JWT and Spring Security

**Developer:** [Prajwal Somvanshi]

---

## 📄 License

No open-source license has been added yet. All rights are reserved by the project author unless a license is added.

---

⭐ If you find this project interesting, feel free to explore the repository and its implementation.
