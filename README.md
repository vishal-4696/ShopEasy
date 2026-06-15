# 🛒 ShopEasy — Full Stack E-Commerce App

A complete full stack e-commerce application built with the MERN stack (MongoDB, Express, React, Node.js) featuring user authentication, product management, and a shopping cart system.

## 🌐 Live Demo

- **Frontend:** [https://shopeasy-frontend-neon.vercel.app](https://shopeasy-frontend-neon.vercel.app)
- **Backend API:** [https://shopeasy-backend-l1j1.onrender.com](https://shopeasy-backend-l1j1.onrender.com)

---

## ✨ Features

- 🔐 **User Authentication** — Register & Login with JWT tokens
- 🛍️ **Product Listing** — Browse all products fetched from MongoDB
- 🛒 **Shopping Cart** — Add, remove, and update product quantities
- 💰 **Price Calculation** — Real-time total price updates
- 📱 **Responsive Design** — Works on mobile, tablet, and desktop
- 🔒 **Protected Routes** — Cart accessible only to logged-in users

---

## 🧰 Tech Stack

### Frontend
| Technology | Purpose |
|------------|---------|
| React.js | UI Library |
| Tailwind CSS | Styling |
| React Router DOM | Client-side Routing |
| Context API | Global State Management |
| Fetch API | HTTP Requests |

### Backend
| Technology | Purpose |
|------------|---------|
| Node.js | Runtime Environment |
| Express.js | Web Framework |
| MongoDB | Database |
| Mongoose | ODM for MongoDB |
| JWT | Authentication |
| bcryptjs | Password Encryption |
| CORS | Cross-Origin Requests |

### Deployment
| Service | Purpose |
|---------|---------|
| Vercel | Frontend Hosting |
| Render | Backend Hosting |
| MongoDB Atlas | Cloud Database |

---

## 📁 Project Structure

```
shopeasy/
├── frontend/                  # React App
│   ├── src/
│   │   ├── components/
│   │   │   ├── Navbar.jsx     # Navigation bar
│   │   │   └── ProductCard.jsx # Product card component
│   │   ├── pages/
│   │   │   ├── Home.jsx       # Product listing page
│   │   │   ├── Login.jsx      # Login page
│   │   │   ├── Register.jsx   # Register page
│   │   │   └── Cart.jsx       # Shopping cart page
│   │   ├── context/
│   │   │   └── AuthContext.jsx # Global auth state
│   │   ├── utils/
│   │   │   └── api.js         # API helper functions
│   │   ├── App.jsx            # Routes configuration
│   │   └── main.jsx           # Entry point
│   └── package.json
│
└── backend/                   # Node.js + Express API
    ├── config/
    │   └── db.js              # MongoDB connection
    ├── controllers/
    │   ├── userController.js  # Auth logic
    │   ├── productController.js # Product CRUD
    │   └── cartController.js  # Cart logic
    ├── middleware/
    │   └── authMiddleware.js  # JWT verification
    ├── models/
    │   ├── User.js            # User schema
    │   ├── Product.js         # Product schema
    │   └── Cart.js            # Cart schema
    ├── routes/
    │   ├── userRoutes.js      # Auth routes
    │   ├── productRoutes.js   # Product routes
    │   └── cartRoutes.js      # Cart routes
    ├── server.js              # Entry point
    └── package.json
```

---

## 🔌 API Endpoints

### Auth Routes
| Method | Endpoint | Description | Auth Required |
|--------|----------|-------------|---------------|
| POST | /api/users/register | Register new user | ❌ |
| POST | /api/users/login | Login user | ❌ |
| GET | /api/users/profile | Get user profile | ✅ |

### Product Routes
| Method | Endpoint | Description | Auth Required |
|--------|----------|-------------|---------------|
| GET | /api/products | Get all products | ❌ |
| GET | /api/products/:id | Get single product | ❌ |
| POST | /api/products | Create product | ✅ |
| PUT | /api/products/:id | Update product | ✅ |
| DELETE | /api/products/:id | Delete product | ✅ |

### Cart Routes
| Method | Endpoint | Description | Auth Required |
|--------|----------|-------------|---------------|
| GET | /api/cart | Get user's cart | ✅ |
| POST | /api/cart | Add item to cart | ✅ |
| PUT | /api/cart/:productId | Update quantity | ✅ |
| DELETE | /api/cart/:productId | Remove item | ✅ |

---

## 🚀 Getting Started Locally

### Prerequisites
- Node.js v18+
- MongoDB Atlas account
- Git

### 1. Clone the Repository
```bash
git clone https://github.com/YOUR_USERNAME/shopeasy.git
cd shopeasy
```

### 2. Setup Backend
```bash
cd backend
npm install
```

Create `.env` file in backend folder:
```
MONGO_URI=your_mongodb_connection_string
PORT=5000
JWT_SECRET=your_jwt_secret_key
```

Run backend:
```bash
npm run dev
```

### 3. Setup Frontend
```bash
cd frontend
npm install
```

Update `src/utils/api.js`:
```js
const API_URL = 'http://localhost:5000'
```

Run frontend:
```bash
npm run dev
```

### 4. Open App
```
http://localhost:5173
```

## 🔐 Environment Variables

### Backend `.env`
```
MONGO_URI=mongodb+srv://...
PORT=5000
JWT_SECRET=your_secret_key
```

---

## 👨‍💻 Author

**Vishal**
- GitHub: [vishal-4696](https://github.com/vishal-4696)

---
