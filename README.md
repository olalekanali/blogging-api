
# 📝 Blogging API

A RESTful Blogging API built with **Node.js**, **Express**, and **MongoDB** that allows authenticated users to create, manage, and publish blog posts.

This project implements proper authentication, authorization, pagination, filtering, and blog state management (`draft` → `published`).

---

## 🚀 Live Demo

* **Base URL:** `https://blogging-api-letz.onrender.com/`

---

## 📌 Features

### 👤 Authentication & Authorization

* User Registration
* User Login (JWT-based authentication)
* Password hashing with bcrypt
* Protected routes using JWT middleware

### 📝 Blog Management

* Authenticated users can create blogs (default state: `draft`)
* Only blog authors can:

  * Edit their blogs (draft or published)
  * Delete their blogs
  * Change blog state from `draft` → `published`
* Blog owner can retrieve their own blogs
* Public users can:

  * View only `published` blogs

### 🔍 Blog Query Capabilities

* Pagination
* Filtering by:

  * Author
  * Title
  * Tags
* Sorting by:

  * Reading time
  * Timestamp
* Reading time calculation

---

## 🛠️ Tech Stack

* **Backend:** Node.js, Express
* **Database:** MongoDB (Mongoose ODM)
* **Authentication:** JWT (jsonwebtoken)
* **Password Hashing:** bcrypt
* **Deployment:** Render

---

## 📂 Project Structure

```
blogging-api/
│
├── controllers/
│   ├── auth.controller.js
│   └── blog.controller.js
│
├── models/
│   ├── user.model.js
│   └── blog.model.js
│
├── routes/
│   ├── auth.routes.js
│   └── blog.routes.js
│
├── middlewares/
│   └── auth.middleware.js
│
├── server.js
└── README.md
```

---

## ⚙️ Installation & Setup

### 1️⃣ Clone Repository

```bash
git clone https://github.com/olalekanali/blogging-api.git
cd blogging-api
```

### 2️⃣ Install Dependencies

```bash
npm install
```

### 3️⃣ Create `.env` File

```env
PORT=3000
MONGO_URI=your_mongodb_connection_string
JWT_SECRET=your_secret_key
```

### 4️⃣ Run Development Server

```bash
npm run dev
```

### 5️⃣ Production Mode

```bash
npm start
```

---

## 🔐 Authentication Flow

1. Register user
2. Login user
3. Receive JWT token
4. Pass token in headers:

```
Authorization: Bearer your_token_here
```

---

## 📌 API Endpoints

### 🔑 Auth Routes

| Method | Endpoint       | Description       |
| ------ | -------------- | ----------------- |
| POST   | /auth/register | Register new user |
| POST   | /auth/login    | Login user        |

---

### 📝 Blog Routes

| Method | Endpoint         | Description                 |
| ------ | ---------------- | --------------------------- |
| POST   | /blogs           | Create blog (Authenticated) |
| GET    | /blogs           | Get all published blogs     |
| GET    | /blogs/:id       | Get single blog             |
| PATCH  | /blogs/:id       | Edit blog (Author only)     |
| DELETE | /blogs/:id       | Delete blog (Author only)   |
| PATCH  | /blogs/:id/state | Change state to published   |

---

## 🧠 Blog States

Each blog has a `state` field:

```js
state: {
  type: String,
  enum: ["draft", "published"],
  default: "draft"
}
```

* Newly created blogs are saved as `draft`
* Only author can change to `published`
* Only `published` blogs appear in public GET request

---

## 🧮 Reading Time Calculation

Reading time is calculated automatically based on word count:

```
Average reading speed: 200 words per minute
```

Stored in the blog document.

---

## 📖 Example Blog JSON

```json
{
  "title": "Understanding REST APIs",
  "description": "A beginner guide to RESTful services",
  "tags": ["api", "backend", "nodejs"],
  "body": "REST stands for Representational State Transfer..."
}
```

---

## 🧪 Testing with Postman

1. Register User
2. Login → Copy JWT token
3. Set Authorization Header:

   ```
   Bearer your_token
   ```
4. Test protected routes



## 🚦 Error Handling

Standard HTTP status codes:

* 200 → Success
* 201 → Created
* 400 → Bad Request
* 401 → Unauthorized
* 403 → Forbidden
* 404 → Not Found
* 500 → Internal Server Error

---

## 🏆 Assignment Requirements Covered

✅ User authentication
✅ JWT authorization
✅ Draft & published states
✅ Only author can edit/delete
✅ Blog owner can view their blogs
✅ Public access only to published blogs
✅ Pagination & filtering
✅ Reading time calculation

---

## 🧑‍💻 Author

Ali Aliyu
Backend Engineering Student
AltSchool Africa

