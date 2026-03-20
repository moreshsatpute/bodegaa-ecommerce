# 🛒 Bodegaa E-Commerce Clone — MERN Stack

A full-stack e-commerce platform inspired by **bodegaa.in**, built with the MERN stack.

---

## 📁 Project Structure

```
bodegaa-clone/
├── client/       → React + Vite + Redux + Tailwind (Frontend)
└── server/       → Node + Express + MongoDB (Backend)
```

---

## ⚙️ Prerequisites

- Node.js v18+
- MongoDB (local or Atlas)
- Twilio account (for real SMS OTP, optional in dev)

---

## 🚀 Setup Instructions

### 1. Clone & Install

```bash
# Backend
cd server
npm install

# Frontend
cd ../client
npm install
```

---

### 2. Configure Backend Environment

```bash
cd server
cp .env.example .env
```

Edit `.env`:

```env
PORT=5000
MONGO_URI=mongodb://localhost:27017/bodegaa
JWT_SECRET=your_super_secret_key
JWT_EXPIRE=30d

# Twilio (optional — dev mode shows OTP in console)
TWILIO_ACCOUNT_SID=ACxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxx
TWILIO_AUTH_TOKEN=xxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxx
TWILIO_PHONE_NUMBER=+1XXXXXXXXXX

ADMIN_EMAIL=admin@bodegaa.in
ADMIN_PASSWORD=Admin@123
```

> **Dev Mode:** If Twilio credentials are not configured, OTP will be printed in the server console automatically.

---

### 3. Seed Admin Account

Start the server first, then run:

```bash
curl -X POST http://localhost:5000/api/admin/seed
```

Or open in browser: `http://localhost:5000/api/admin/seed`

This creates the admin account:
- **Email:** admin@bodegaa.in
- **Password:** Admin@123

---

### 4. Run the Project

**Terminal 1 — Backend:**
```bash
cd server
npm run dev
```
Server runs at: `http://localhost:5000`

**Terminal 2 — Frontend:**
```bash
cd client
npm run dev
```
Frontend runs at: `http://localhost:5173`

---

## 🔗 Routes

### User Routes
| Route | Description |
|---|---|
| `/` | Home Page |
| `/login` | Login with Mobile OTP |
| `/verify-otp` | OTP Verification |
| `/products` | Product Listing |
| `/category/:slug` | Product Category |
| `/product/:id` | Product Detail |
| `/cart` | Cart (Protected) |
| `/profile` | User Profile (Protected) |

### Admin Routes
| Route | Description |
|---|---|
| `/admin/login` | Admin Login |
| `/admin/dashboard` | Dashboard & Stats |
| `/admin/products` | Manage Products |
| `/admin/categories` | Manage Categories |
| `/admin/orders` | Manage Orders |

---

## 📡 API Endpoints

### Auth
```
POST /api/auth/send-otp          → Send OTP to phone
POST /api/auth/verify-otp        → Verify OTP & get JWT
GET  /api/auth/me                → Get current user
PUT  /api/auth/update-profile    → Update profile
```

### Admin
```
POST /api/admin/seed             → Create initial admin
POST /api/admin/login            → Admin login
GET  /api/admin/dashboard        → Stats
GET  /api/admin/users            → All users
GET  /api/admin/orders           → All orders
PUT  /api/admin/orders/:id       → Update order status
```

### Products
```
GET    /api/products             → All products (with filters)
GET    /api/products/:id         → Single product
POST   /api/products             → Create (Admin)
PUT    /api/products/:id         → Update (Admin)
DELETE /api/products/:id         → Delete (Admin)
```

### Categories
```
GET    /api/categories           → All categories
GET    /api/categories/:slug     → Single category
POST   /api/categories           → Create (Admin)
PUT    /api/categories/:id       → Update (Admin)
DELETE /api/categories/:id       → Delete (Admin)
```

### Cart
```
GET    /api/cart                 → Get cart
POST   /api/cart/add             → Add item
PUT    /api/cart/update          → Update quantity
DELETE /api/cart/remove/:id      → Remove item
DELETE /api/cart/clear           → Clear cart
```

### Orders
```
POST /api/orders                 → Place order
GET  /api/orders/my-orders       → My orders
GET  /api/orders/:id             → Order detail
```

---

## 🛠️ Tech Stack

| Layer | Technology |
|---|---|
| Frontend | React 18, Vite, Tailwind CSS |
| State | Redux Toolkit |
| Routing | React Router v6 |
| HTTP | Axios |
| Backend | Node.js, Express |
| Database | MongoDB, Mongoose |
| Auth | JWT, Twilio OTP |
| Notifications | React Hot Toast |

---

## 🌐 Deployment

### Frontend (Vercel)
```bash
cd client
npm run build
# Deploy dist/ to Vercel
```

### Backend (Render / Railway)
- Set all `.env` variables in dashboard
- Set start command: `node server.js`
- Update `VITE_API_URL` in frontend if needed

---

© 2025 Bodegaa Clone — Built with ❤️ using MERN Stack
