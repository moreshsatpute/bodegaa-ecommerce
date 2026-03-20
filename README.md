# 🛒 Bodegaa E-Commerce Platform — MERN Stack

> A full-stack e-commerce platform inspired by **bodegaa.in**
> Built with MongoDB, Express.js, React.js, Node.js

---

## 📌 Project Overview

This project is a complete e-commerce web application replicating the core functionality of **bodegaa.in** — an online supermarket platform. It includes a customer-facing storefront and a fully functional admin panel for managing the store.

**Reference Website:** https://bodegaa.in

---

## 🖥️ Tech Stack

| Layer | Technology |
|---|---|
| Frontend | React 18, Vite, Tailwind CSS |
| State Management | Redux Toolkit |
| Backend | Node.js, Express.js |
| Database | MongoDB (Local / Atlas) |
| Authentication | JWT Token + Twilio OTP |
| HTTP Client | Axios |

---

## 📁 Project Structure

```
bodegaa-clone/
├── client/                  → React Frontend
│   └── src/
│       ├── pages/           → All screens (Login, Home, Cart, etc.)
│       ├── pages/admin/     → Admin screens
│       ├── components/      → Navbar, Footer, ProductCard
│       ├── features/        → Redux slices (auth, cart, products)
│       └── api/             → Axios API config
│
├── server/                  → Node + Express Backend
│   ├── models/              → MongoDB schemas
│   ├── controllers/         → Business logic
│   ├── routes/              → API endpoints
│   ├── middleware/          → Auth guards
│   └── server.js            → Entry point
│
└── README.md
```

---

## ⚙️ Setup & Installation

### Prerequisites
- Node.js v18+
- MongoDB (Local) OR MongoDB Atlas account

---

### Step 1 — Extract Project

```
Extract bodegaa-clone.zip
Open folder in VS Code
```

---

### Step 2 — Backend Setup

Open Terminal 1:

```bash
cd server
npm install
```

Create `.env` file inside `server/` folder:

```env
PORT=5000
MONGO_URI=mongodb://localhost:27017/bodegaa
JWT_SECRET=bodegaa_super_secret_jwt_key_2024
JWT_EXPIRE=30d

TWILIO_ACCOUNT_SID=ACxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxx
TWILIO_AUTH_TOKEN=xxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxx
TWILIO_PHONE_NUMBER=+1XXXXXXXXXX

ADMIN_EMAIL=admin@bodegaa.in
ADMIN_PASSWORD=Admin@123

NODE_ENV=development
```

Start Backend:

```bash
npm run dev
```

✅ Success output:
```
✅ Server running on port 5000
✅ MongoDB Connected: localhost
```

---

### Step 3 — Create Admin Account (Run Once Only)

Open PowerShell and run:

```bash
curl.exe -X POST "http://localhost:5000/api/admin/seed"
```

✅ Response:
```json
{ "success": true, "message": "Admin created successfully" }
```

---

### Step 4 — Frontend Setup

Open Terminal 2:

```bash
cd client
npm install
npm run dev
```

✅ Success output:
```
➜  Local:   http://localhost:5173/
```

---

## 🔗 Access Links

| Link | Description |
|---|---|
| http://localhost:5173 | 🛒 Customer Website |
| http://localhost:5173/login | 👤 Customer Login |
| http://localhost:5173/admin/login | 🔐 Admin Panel Login |
| http://localhost:5000 | ⚙️ Backend API |

---

## 👤 Customer Login — How It Works

### Step 1 — Open Website
```
http://localhost:5173/login
```

### Step 2 — Enter Mobile Number
```
Enter any 10-digit Indian mobile number
Example: 9876543210
Click "Send OTP"
```

### Step 3 — About OTP
```
⚠️ Important Note:
Twilio SMS service requires a paid plan for sending OTP
to any mobile number. This project is currently running
in Development Mode. OTP is shown in the backend server
console (Terminal 1) instead of sending a real SMS.

In Production with a paid Twilio plan, real OTP SMS
will be delivered to the customer's phone automatically.
```

### Step 4 — Get OTP from Backend Terminal
```
Look in Terminal 1 (where backend is running):

📱 DEV OTP for 9876543210: 432156
                             ^^^^^^
                          Copy this OTP
```

### Step 5 — Verify & Login
```
Enter the 6-digit OTP from terminal
Click "Verify OTP"
✅ Login Successful — Redirected to Home Page!
```

---

## 🔐 Admin Panel — Complete Guide

### Admin Login Credentials

```
URL:      http://localhost:5173/admin/login
Email:    admin@bodegaa.in
Password: Admin@123
```

---

### Admin Sidebar Menu

```
📊 Dashboard     → View stats & recent orders
📦 Products      → Add / Edit / Delete products
📋 Categories    → Add / Edit / Delete categories
🛍️ Orders        → View & update order status
```

---

### How to Add a Category (Do This First!)

```
Step 1: Go to → http://localhost:5173/admin/categories
Step 2: Click "+ Add Category" (top right green button)
Step 3: Fill the form:

        Category Name : Fruits & Vegetables   ← Required
        Image URL     : https://...           ← Optional (paste any image link)
        Description   : Fresh farm produce    ← Optional
        Sort Order    : 1                     ← Optional (display order)

Step 4: Click "Create" ✅ Done!
```

**Suggested Categories:**
```
1. Fruits & Vegetables
2. Dairy & Eggs
3. Snacks
4. Beverages
5. Bakery
6. Personal Care
```

---

### How to Add a Product

```
Step 1: Go to → http://localhost:5173/admin/products
Step 2: Click "+ Add Product" (top right green button)
Step 3: Fill the form:

        Product Name  : Fresh Banana          ← Required
        Brand         : Fresho                ← Optional
        Unit          : 1 dozen               ← e.g. 500g, 1kg, 1L, 1 piece
        Image URLs    : https://img.com/...   ← Paste image URL (comma separated for multiple)
        Price ₹       : 49                    ← Actual selling price (Required)
        MRP ₹         : 60                    ← Original marked price (Required)
        Stock         : 100                   ← Available quantity (Required)
        Category      : Fruits & Vegetables ▼ ← Select from dropdown (Required)
        Description   : Fresh ripe bananas... ← Optional
        ☑ Trending    : Check if trending     ← Shows on home page
        ☑ Featured    : Check if featured     ← Shows in deals section

Step 4: Click "Create" ✅ Done!

💡 Tip: Discount % is auto-calculated!
        MRP ₹60 − Price ₹49 = 18% OFF shown automatically
```

---

### How to Edit or Delete a Product

```
Step 1: Go to → http://localhost:5173/admin/products
Step 2: Find the product in the table
Step 3: 
        ✏️ Edit   → Click pencil icon → Update → "Update" button
        🗑️ Delete → Click trash icon → Confirm → Product removed
```

---

### How to Manage Orders

```
Step 1: Go to → http://localhost:5173/admin/orders
Step 2: See all orders in table:
        • Order ID  • Customer Name  • Phone
        • Items     • Total Amount   • Payment
        • Status    • Date

Step 3: Update Order Status using dropdown:

        Placed → Confirmed → Packed → Shipped → Delivered
                                              ↘ Cancelled

Step 4: Select new status from dropdown → Auto saved ✅
```

---

## 🛍️ Customer Screens — All Pages

### 1. Home Page — http://localhost:5173
```
✅ Hero Banner with Shop Now button
✅ Shop by Categories grid
✅ Trending Products section
✅ App Download Banner
✅ Features row (Best Price, Returns, Free Delivery)
✅ Footer with contact info
```

### 2. Login Screen — http://localhost:5173/login
```
✅ Mobile number input with +91 prefix
✅ Send OTP button
✅ Matching Bodegaa.in design
```

### 3. OTP Verification — http://localhost:5173/verify-otp
```
✅ 6-digit OTP input boxes
✅ Auto-focus next box on typing
✅ Paste OTP support
✅ Resend OTP with 30 second timer
✅ Dev mode note displayed
```

### 4. Product Listing — http://localhost:5173/products
```
✅ Category filter sidebar
✅ Sort by: Newest / Price / Rating / Discount
✅ Search results display
✅ Pagination
✅ Add to Cart from listing
✅ Discount badge on cards
```

### 5. Product Category — http://localhost:5173/category/:slug
```
✅ Category header with image & description
✅ All products in selected category
✅ Quick category switching tabs
```

### 6. Product Detail — http://localhost:5173/product/:id
```
✅ Product image gallery
✅ Price, MRP with discount badge
✅ Stock status indicator
✅ Quantity selector (+/-)
✅ Add to Cart button
✅ Wishlist button
✅ Free Delivery / Return / Genuine badges
✅ Full product description
```

### 7. Cart Page — http://localhost:5173/cart
```
✅ All cart items with images
✅ Increase / Decrease quantity
✅ Remove individual items
✅ Order summary with subtotal
✅ Free delivery above ₹500
✅ Delivery charge ₹40 below ₹500
✅ Total amount calculation
✅ Proceed to Checkout button
```

### 8. Profile Page — http://localhost:5173/profile
```
✅ Account Info (Name, Email, Phone)
✅ Phone number locked (cannot change)
✅ Edit & save profile
✅ My Orders tab
✅ My Address tab
✅ Logout option
```

---

## 📡 API Endpoints

### Authentication
```
POST /api/auth/send-otp       → Send OTP to phone
POST /api/auth/verify-otp     → Verify OTP, get JWT
GET  /api/auth/me             → Get logged in user
PUT  /api/auth/update-profile → Update name & email
```

### Admin
```
POST /api/admin/seed          → Create admin (run once)
POST /api/admin/login         → Admin login
GET  /api/admin/dashboard     → Stats & recent orders
GET  /api/admin/users         → All users list
GET  /api/admin/orders        → All orders list
PUT  /api/admin/orders/:id    → Update order status
```

### Products
```
GET    /api/products          → All products with filters
GET    /api/products/:id      → Single product
POST   /api/products          → Create (Admin only)
PUT    /api/products/:id      → Update (Admin only)
DELETE /api/products/:id      → Delete (Admin only)
```

### Categories
```
GET    /api/categories        → All categories
GET    /api/categories/:slug  → Single category
POST   /api/categories        → Create (Admin only)
PUT    /api/categories/:id    → Update (Admin only)
DELETE /api/categories/:id    → Delete (Admin only)
```

### Cart
```
GET    /api/cart              → Get user cart
POST   /api/cart/add          → Add to cart
PUT    /api/cart/update       → Update quantity
DELETE /api/cart/remove/:id   → Remove item
DELETE /api/cart/clear        → Clear cart
```

### Orders
```
POST /api/orders              → Place order
GET  /api/orders/my-orders    → My orders
GET  /api/orders/:id          → Order detail
```

---

## ✅ Completed Features

| Screen / Feature | Status |
|---|---|
| Login with Mobile OTP | ✅ Complete |
| OTP Verification Screen | ✅ Complete |
| Home Page (Bodegaa style) | ✅ Complete |
| Product Listing with Filters & Sort | ✅ Complete |
| Product Category Page | ✅ Complete |
| Product Detail Page | ✅ Complete |
| Cart Page | ✅ Complete |
| User Profile Page | ✅ Complete |
| Admin — Separate Login | ✅ Complete |
| Admin — Dashboard & Stats | ✅ Complete |
| Admin — Manage Products | ✅ Complete |
| Admin — Manage Categories | ✅ Complete |
| Admin — Manage Orders | ✅ Complete |
| JWT Authentication | ✅ Complete |
| Protected Routes | ✅ Complete |
| Redux State Management | ✅ Complete |
| Responsive Design | ✅ Complete |
| Search Functionality | ✅ Complete |
| Auto Discount Calculation | ✅ Complete |
| Free Delivery Logic | ✅ Complete |

---

## ⚠️ OTP — Development vs Production

| | Development (Current) | Production |
|---|---|---|
| OTP Delivery | Backend terminal console | Real SMS to phone |
| Twilio Plan | Free / Not required | Paid plan needed |
| Setup | Works immediately | Twilio credentials in .env |
| Cost | ₹0 | Twilio SMS charges apply |

---

## 📞 Quick Reference Card

```
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
  BODEGAA E-COMMERCE — QUICK ACCESS
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

  🌐 Customer Website
     http://localhost:5173

  🔐 Admin Panel
     http://localhost:5173/admin/login
     Email    : admin@bodegaa.in
     Password : Admin@123

  📱 Customer Login
     URL      : http://localhost:5173/login
     Number   : Any 10-digit mobile number
     OTP      : Check backend terminal

  ⚙️ Backend API
     http://localhost:5000

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
```

---

© 2025 Bodegaa E-Commerce Clone | MERN Stack | Built for Assignment
