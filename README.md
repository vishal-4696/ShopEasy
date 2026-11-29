# 🛒 ShopEasy — Full Stack E-Commerce App

A full stack e-commerce application built with the MERN stack (MongoDB, Express, React, Node.js) featuring user authentication, product browsing, a shopping cart, and a checkout flow with order placement.

## 🌐 Live Demo

- **Frontend:** [https://shopeasy-frontend-neon.vercel.app](https://shopeasy-frontend-neon.vercel.app)
- **Backend API:** [https://shopeasy-backend-3kyi.onrender.com](https://shopeasy-backend-3kyi.onrender.com)

> The backend runs on Render's free tier, so the first request may take 30–60 seconds to wake up.

---

## ✨ Features

- 🔐 **User Authentication** — Register & Login with JWT tokens
- 🛍️ **Product Listing** — Browse all products fetched from MongoDB
- 🛒 **Shopping Cart** — Add, remove, and update product quantities
- 💰 **Price Calculation** — Real-time total price updates
- 💳 **Checkout Page** — Enter shipping details, review order summary, and place an order
- 📦 **Order Placement** — Orders saved to MongoDB and linked to the logged-in user
- 🧹 **Cart Clearing** — Cart is emptied automatically after a successful order
- 📱 **Responsive Design** — Works on mobile, tablet, and desktop
- 🔒 **Protected Routes** — Cart and checkout accessible only to logged-in users

---

## 🛠️ What I Built

- Designed and built the full MERN application from scratch, frontend to deployment
- Implemented JWT authentication with bcrypt password hashing and protected API routes
- Built REST APIs for users, products, cart, and orders using Express and Mongoose
- Managed global auth state on the frontend with Context API
- Added a checkout page with shipping form, order summary, and order creation
- Styled the UI with Tailwind CSS, fully responsive
- Deployed the frontend on Vercel, backend on Render, database on MongoDB Atlas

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
ShopEasy/
├── frontend/
│   ├── src/
│   │   ├── components/
│   │   │   ├── Navbar.jsx
│   │   │   └── ProductCard.jsx
│   │   ├── pages/
│   │   │   ├── Home.jsx
│   │   │   ├── Login.jsx
│   │   │   ├── Register.jsx
│   │   │   ├── Cart.jsx
│   │   │   └── Checkout.jsx      # Shipping + order summary
│   │   ├── context/
│   │   │   └── AuthContext.jsx
│   │   ├── utils/
│   │   │   └── api.js
│   │   ├── App.jsx
│   │   └── main.jsx
│   └── package.json
│
└── backend/
    ├── config/
    │   └── db.js
    ├── controllers/
    │   ├── userController.js
    │   ├── productController.js
    │   ├── cartController.js
    │   └── orderController.js    # Order creation
    ├── middleware/
    │   └── authMiddleware.js
    ├── models/
    │   ├── User.js
    │   ├── Product.js
    │   ├── Cart.js
    │   └── Order.js              # Order schema
    ├── routes/
    │   ├── userRoutes.js
    │   ├── productRoutes.js
    │   ├── cartRoutes.js
    │   └── orderRoutes.js
    ├── server.js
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

### Order Routes
| Method | Endpoint | Description | Auth Required |
|--------|----------|-------------|---------------|
| POST | /api/orders | Place order from cart | ✅ |
| GET | /api/orders | Get user's orders | ✅ |

---

## 🚀 Getting Started Locally

### Prerequisites
- Node.js v18+
- MongoDB Atlas account
- Git

### 1. Clone the Repository
```bash
git clone https://github.com/vishal-4696/ShopEasy.git
cd ShopEasy
```

### 2. Setup Backend
```bash
cd backend
npm install
```

Create `.env` in the backend folder:
```
MONGO_URI=your_mongodb_connection_string
PORT=5000
JWT_SECRET=your_jwt_secret_key
```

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

```bash
npm run dev
```

### 4. Open App
```
http://localhost:5173
```

---

## 🔐 Environment Variables

### Backend `.env`
```
MONGO_URI=mongodb+srv://...
PORT=5000
JWT_SECRET=your_secret_key
```

---

## 🔮 Future Improvements

- Payment gateway integration (Razorpay/Stripe)
- Order history page
- Admin dashboard for products and orders
- Product search and filters

---

## 👨‍💻 Author

**Vishal**
- GitHub: [vishal-4696](https://github.com/vishal-4696)
- LinkedIn: [vishal-d6476](https://linkedin.com/in/vishal-d6476)
