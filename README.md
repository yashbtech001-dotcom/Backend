# Finance Dashboard Backend

## 📌 Project Overview

Finance Dashboard Backend is a RESTful API built using **Node.js, Express, and MongoDB** that manages financial records, user roles, and dashboard analytics.

The system allows different users to interact with financial data based on their roles and permissions. It provides secure access, financial record management, and summary-level dashboard insights.

This project demonstrates backend architecture, API design, role-based access control, data modeling, and validation.

---

## 🎯 Objective

The objective of this project is to build a structured backend system that:

* Manages users and roles
* Stores financial records
* Provides dashboard analytics
* Enforces role-based access control
* Handles validation and errors properly
* Uses a database for persistence

---

## 🛠️ Tech Stack

* Node.js
* Express.js
* MongoDB (Local)
* Mongoose
* JWT Authentication
* bcryptjs
* express-validator
* cors
* dotenv
* nodemon

---

## 📁 Project Structure

```
finance-dashboard-backend/
│
├── config/
│   └── db.js
│
├── controllers/
│   ├── userController.js
│   ├── financeController.js
│   └── dashboardController.js
│
├── middleware/
│   ├── authMiddleware.js
│   └── roleMiddleware.js
│
├── models/
│   ├── User.js
│   └── Finance.js
│
├── routes/
│   ├── userRoutes.js
│   ├── financeRoutes.js
│   └── dashboardRoutes.js
│
├── .env
├── .gitignore
├── app.js
├── server.js
├── package.json
└── README.md
```

---

## ⚙️ Installation and Setup

### 1. Clone the repository

```
git clone https://github.com/your-username/finance-dashboard-backend.git
```

### 2. Go to project folder

```
cd finance-dashboard-backend
```

### 3. Install dependencies

```
npm install
```

### 4. Create .env file

```
PORT=5000
MONGO_URI=mongodb://127.0.0.1:27017/financeDB
JWT_SECRET=secret123
```

### 5. Start MongoDB

```
mongod
```

### 6. Run server

```
npm run dev
```

or

```
npm start
```

Server runs on:

```
http://localhost:5000
```

---

## 👤 User Roles

### 1. Viewer

* Can view dashboard data
* Cannot modify records

### 2. Analyst

* Can view financial records
* Can view dashboard analytics

### 3. Admin

* Can create users
* Can create/update/delete financial records
* Full system access

---

## 🔐 Authentication

JWT-based authentication is used.

After login, a token is generated and must be added in headers:

```
Authorization: <token>
```

---

## 📡 API Endpoints

### User APIs

#### Register User

```
POST /api/users/register
```

#### Login

```
POST /api/users/login
```

#### Get All Users (Admin only)

```
GET /api/users
```

---

### Finance APIs

#### Create Finance Record

```
POST /api/finance
```

#### Get Finance Records

```
GET /api/finance
```

Filters:

```
/api/finance?type=income
/api/finance?category=salary
/api/finance?page=1&limit=10
```

#### Update Finance

```
PUT /api/finance/:id
```

#### Delete Finance

```
DELETE /api/finance/:id
```

---

### Dashboard APIs

#### Total Income

```
GET /api/dashboard/income
```

#### Total Expense

```
GET /api/dashboard/expense
```

#### Net Balance

```
GET /api/dashboard/balance
```

#### Category Summary

```
GET /api/dashboard/category
```

#### Recent Activity

```
GET /api/dashboard/recent
```

---

## 📊 Dashboard Features

* Total income calculation
* Total expense calculation
* Net balance
* Category-wise summary
* Recent transactions
* Aggregation using MongoDB

---

## 🗄️ Database

### Users Collection

* name
* email
* password
* role
* status
* createdAt

### Finance Collection

* amount
* type
* category
* date
* notes
* createdBy

---

## ⚠️ Validation and Error Handling

* Required fields validation
* Duplicate user prevention
* JWT authentication checks
* Role-based authorization
* Proper HTTP status codes

### Status Codes

* 200 → Success
* 201 → Created
* 400 → Bad Request
* 401 → Unauthorized
* 403 → Forbidden
* 500 → Server Error

---

## ✨ Optional Features Included

* JWT Authentication
* Role-based access control
* Pagination
* Filtering
* MongoDB aggregation
* Clean folder structure
* Environment variables

---

## 🧪 Testing

API testing can be done using:

* Postman
* Thunder Client

---

## 📌 Assumptions

* MongoDB is running locally
* Users must login to access finance and dashboard APIs
* Admin manages users and financial records
* Viewer has limited access

---

## 🚀 Future Improvements

* Swagger API documentation
* Unit testing
* Rate limiting
* Soft delete
* Frontend dashboard
* Docker support
