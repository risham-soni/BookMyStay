# BookMyStay - Full-Stack React & Node.js Application

A modern, responsive accommodation discovery and booking web application built with a decoupled MERN stack (**React + Vite + Express + MongoDB**).

---

## 🏗️ Project Architecture

```
BookMyStay/
├── client/                     # Frontend (React 18 + Vite + Bootstrap 5 / Modern CSS)
│   ├── src/
│   │   ├── components/         # Navbar, Footer, CategoriesBar, ListingCard, StarRating, ProtectedRoute
│   │   ├── context/            # AuthContext (JWT Authentication & state)
│   │   ├── pages/              # ListingIndex, ListingDetail, NewListing, EditListing, Login, Signup, NotFound
│   │   ├── services/           # Axios REST API Client
│   │   ├── App.jsx             # React Router v6 Configuration
│   │   └── main.jsx
│   ├── index.html
│   ├── package.json
│   └── vite.config.js
│
├── server/                     # Backend REST API (Node.js + Express + MongoDB)
│   ├── controllers/            # JSON REST Controllers (listings, reviews, auth)
│   ├── models/                 # Mongoose models (Listing, Review, User)
│   ├── routes/                 # Express API routes (/api/listings, /api/reviews, /api/auth)
│   ├── middleware.js           # JWT verification, Authorization, Joi validations
│   ├── cloudConfig.js          # Cloudinary media storage configuration
│   ├── schema.js               # Joi validation schemas
│   ├── init/                   # DB seed data & scripts
│   ├── app.js                  # Express App entrypoint
│   └── package.json
│
├── package.json                # Root scripts to run client & server concurrently
└── README.md
```

---

## ✨ Features

- **Decoupled Architecture**: Clean separation between frontend (React SPA) and backend (REST API).
- **Interactive Explore & Filter**: Search destination bar, category filters (Trending, Rooms, Mountains, Castles, etc.), and instant +18% GST calculation toggle.
- **Listing Management (CRUD)**: Create, view, edit, and delete listings with Cloudinary image upload support or direct image URLs.
- **Review System**: Submit reviews with interactive star ratings and comments. Review authors can delete their reviews.
- **JWT & Role Authentication**: Secure signup and login with token persistence and protected routes for hosting and editing.
- **Modern Responsive UI**: Built with Plus Jakarta Sans typography, Bootstrap 5, FontAwesome icons, glassmorphism styling, and `react-hot-toast` notifications.

---

## 🚀 Quick Start Guide

### 1. Prerequisites
- Node.js (v18 or later)
- MongoDB (local instance or MongoDB Atlas)

### 2. Installation

Install dependencies across the entire workspace with a single command:
```bash
npm run install:all
```

Or install individually:
```bash
# In server directory
cd server && npm install

# In client directory
cd ../client && npm install
```

### 3. Environment Configuration

Ensure `server/.env` contains your database and Cloudinary settings:
```env
PORT=8080
NODE_ENV=development
ATLASDB_URL=mongodb://127.0.0.1:27017/wanderlust
SECRET=YourSessionSecret
JWT_SECRET=YourJWTSecretKey
CLOUD_NAME=your_cloudinary_name
CLOUD_API_KEY=your_cloudinary_api_key
CLOUD_API_SECRET=your_cloudinary_api_secret
CLIENT_URL=http://localhost:5173
```

### 4. Seed Database (Optional)

To populate the database with sample listings:
```bash
npm run seed
```

### 5. Running the Application

To run both **Client (Port 5173)** and **Server (Port 8080)** concurrently:
```bash
npm run dev
```

You can also run them independently:
- **Server only**: `npm run server` (runs at [http://localhost:8080](http://localhost:8080))
- **Client only**: `npm run client` (runs at [http://localhost:5173](http://localhost:5173))

Open your browser at [http://localhost:5173](http://localhost:5173) to view the application.

---

## 📦 Building for Production

To build the React frontend for production:
```bash
npm run client:build
```
The optimized bundle will be generated in `client/dist`.
