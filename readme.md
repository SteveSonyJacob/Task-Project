# Full Stack Developer Intern Assignment

## 🚀 Tech Stack

* Backend: CodeIgniter (PHP)
* Frontend: ReactJS
* Database: MySQL
* Authentication: JWT

---

## 📁 Project Structure

* backend/ → CodeIgniter APIs
* frontend/ → React UI
* database/ → SQL file

---

## ⚙️ Backend Setup

1. Navigate to backend:
   cd backend

2. Install dependencies:
   composer install

3. Setup environment:

* Copy .env.example → .env
* Update DB credentials

4. Import database:

* Create database `fullstack_db`
* Import database/database.sql

5. Run server:
   php spark serve

---

## 💻 Frontend Setup

1. Navigate to frontend:
   cd frontend

2. Install dependencies:
   npm install

3. Run app:
   npm start

---

## 🌐 Frontend Proxy Configuration

The frontend uses Vite proxy to communicate with the backend.

* Frontend runs on: http://localhost:5173
* Backend runs on: http://localhost:8080

To avoid CORS issues, API requests are proxied via `vite.config.js`:

```js
server: {
  proxy: {
    '/api': {
      target: 'http://localhost:8080',
      changeOrigin: true
      rewrite: (path) => path.replace(/^\/api/, '')
    }
  }
}
```

Example usage:

* `/api/users` → `http://localhost:8080/users`
* `/api/teachers` → `http://localhost:8080/teachers`


## 🔐 Features Implemented

* User Registration (inserts into 2 tables)
* Login with JWT authentication
* Protected APIs using token
* Users data table
* Teachers data table
* Responsive UI with modern design

---

## 🔑 API Endpoints

* POST /register
* POST /login
* GET /users (protected)
* GET /teachers (protected)

---

## 📌 Notes

* JWT token must be included in headers:
  Authorization: Bearer <token>
* You can refer to `./backend/.env.example` to see the sample .env file which can be used according to your data

---

## 🎯 Author

Steve Sony Jacob
