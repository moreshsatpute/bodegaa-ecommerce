const express = require("express");
const router = express.Router();
const { adminLogin, getDashboardStats, getAllUsers, getAllOrders, updateOrderStatus, seedAdmin } = require("../controllers/adminController");
const { adminProtect } = require("../middleware/adminMiddleware");

router.post("/login", adminLogin);
router.post("/seed", seedAdmin); // Run once to create admin
router.get("/dashboard", adminProtect, getDashboardStats);
router.get("/users", adminProtect, getAllUsers);
router.get("/orders", adminProtect, getAllOrders);
router.put("/orders/:id", adminProtect, updateOrderStatus);

module.exports = router;
