const Admin = require("../models/Admin");
const User = require("../models/User");
const Product = require("../models/Product");
const Order = require("../models/Order");
const Category = require("../models/Category");
const generateToken = require("../utils/generateToken");

// @desc   Admin Login
// @route  POST /api/admin/login
const adminLogin = async (req, res) => {
  const { email, password } = req.body;
  const admin = await Admin.findOne({ email });
  if (!admin || !(await admin.matchPassword(password)))
    return res.status(401).json({ success: false, message: "Invalid credentials" });

  const token = generateToken(admin._id, admin.role);
  res.json({
    success: true,
    token,
    admin: { _id: admin._id, name: admin.name, email: admin.email, role: admin.role },
  });
};

// @desc   Dashboard Stats
// @route  GET /api/admin/dashboard
const getDashboardStats = async (req, res) => {
  const totalUsers = await User.countDocuments();
  const totalProducts = await Product.countDocuments({ isActive: true });
  const totalOrders = await Order.countDocuments();
  const totalCategories = await Category.countDocuments({ isActive: true });

  const revenueData = await Order.aggregate([
    { $match: { orderStatus: { $ne: "Cancelled" } } },
    { $group: { _id: null, total: { $sum: "$totalAmount" } } },
  ]);

  const revenue = revenueData[0]?.total || 0;

  const recentOrders = await Order.find()
    .populate("user", "name phone")
    .sort({ createdAt: -1 })
    .limit(10);

  const orderStatusStats = await Order.aggregate([
    { $group: { _id: "$orderStatus", count: { $sum: 1 } } },
  ]);

  res.json({
    success: true,
    stats: { totalUsers, totalProducts, totalOrders, totalCategories, revenue },
    recentOrders,
    orderStatusStats,
  });
};

// @desc   Get all users
// @route  GET /api/admin/users
const getAllUsers = async (req, res) => {
  const users = await User.find().sort({ createdAt: -1 });
  res.json({ success: true, users });
};

// @desc   Get all orders
// @route  GET /api/admin/orders
const getAllOrders = async (req, res) => {
  const orders = await Order.find()
    .populate("user", "name phone email")
    .sort({ createdAt: -1 });
  res.json({ success: true, orders });
};

// @desc   Update order status
// @route  PUT /api/admin/orders/:id
const updateOrderStatus = async (req, res) => {
  const { orderStatus } = req.body;
  const order = await Order.findById(req.params.id);
  if (!order) return res.status(404).json({ success: false, message: "Order not found" });
  order.orderStatus = orderStatus;
  await order.save();
  res.json({ success: true, message: "Order status updated", order });
};

// @desc   Seed admin (run once)
// @route  POST /api/admin/seed
const seedAdmin = async (req, res) => {
  const exists = await Admin.findOne({ email: process.env.ADMIN_EMAIL });
  if (exists) return res.json({ success: false, message: "Admin already exists" });

  await Admin.create({
    name: "Super Admin",
    email: process.env.ADMIN_EMAIL || "admin@bodegaa.in",
    password: process.env.ADMIN_PASSWORD || "Admin@123",
    role: "superadmin",
  });

  res.json({ success: true, message: "Admin created successfully" });
};

module.exports = { adminLogin, getDashboardStats, getAllUsers, getAllOrders, updateOrderStatus, seedAdmin };
