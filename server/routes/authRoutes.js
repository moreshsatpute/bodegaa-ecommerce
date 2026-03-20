// routes/authRoutes.js
const express = require("express");
const router = express.Router();
const { sendOtp, verifyOtp, getMe, updateProfile } = require("../controllers/authController");
const { protect } = require("../middleware/authMiddleware");

router.post("/send-otp", sendOtp);
router.post("/verify-otp", verifyOtp);
router.get("/me", protect, getMe);
router.put("/update-profile", protect, updateProfile);

module.exports = router;
