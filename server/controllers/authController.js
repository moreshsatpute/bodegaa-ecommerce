const User = require("../models/User");
const OTP = require("../models/OTP");
const generateToken = require("../utils/generateToken");
const { sendOTP } = require("../config/twilio");

// Generate 6-digit OTP
const generateOTP = () => Math.floor(100000 + Math.random() * 900000).toString();

// @desc   Send OTP to phone
// @route  POST /api/auth/send-otp
// @access Public
const sendOtp = async (req, res) => {
  const { phone } = req.body;
  if (!phone) return res.status(400).json({ success: false, message: "Phone number required" });

  const phoneRegex = /^[6-9]\d{9}$/;
  if (!phoneRegex.test(phone))
    return res.status(400).json({ success: false, message: "Invalid Indian phone number" });

  const otp = generateOTP();
  const expiresAt = new Date(Date.now() + 10 * 60 * 1000); // 10 minutes

  // Delete old OTPs for this phone
  await OTP.deleteMany({ phone });

  // Save new OTP
  await OTP.create({ phone, otp, expiresAt });

  // Send via Twilio (skip in dev if no Twilio creds)
  const fullPhone = `+91${phone}`;
  if (process.env.TWILIO_ACCOUNT_SID && process.env.TWILIO_ACCOUNT_SID !== "ACxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxx") {
    const sent = await sendOTP(fullPhone, otp);
    if (!sent) return res.status(500).json({ success: false, message: "Failed to send OTP" });
  } else {
    // DEV MODE: log OTP to console
    console.log(`📱 DEV OTP for ${phone}: ${otp}`);
  }

  // res.json({ success: true, message: "OTP sent successfully" });

  return res.json({ success: true, message: "OTP sent (dev mode)", devOtp: otp });
};

// @desc   Verify OTP and login/register
// @route  POST /api/auth/verify-otp
// @access Public
const verifyOtp = async (req, res) => {
  const { phone, otp } = req.body;
  if (!phone || !otp)
    return res.status(400).json({ success: false, message: "Phone and OTP required" });

  const otpRecord = await OTP.findOne({ phone, verified: false });
  if (!otpRecord) return res.status(400).json({ success: false, message: "OTP not found or expired" });

  if (otpRecord.otp !== otp)
    return res.status(400).json({ success: false, message: "Invalid OTP" });

  if (otpRecord.expiresAt < new Date())
    return res.status(400).json({ success: false, message: "OTP expired" });

  // Mark as verified
  otpRecord.verified = true;
  await otpRecord.save();

  // Find or create user
  let user = await User.findOne({ phone });
  const isNewUser = !user;
  if (!user) user = await User.create({ phone });

  const token = generateToken(user._id, "user");

  res.json({
    success: true,
    message: isNewUser ? "Account created successfully" : "Login successful",
    token,
    user: {
      _id: user._id,
      name: user.name,
      email: user.email,
      phone: user.phone,
      avatar: user.avatar,
    },
    isNewUser,
  });
};

// @desc   Get current user profile
// @route  GET /api/auth/me
// @access Private
const getMe = async (req, res) => {
  const user = await User.findById(req.user._id).select("-__v");
  res.json({ success: true, user });
};

// @desc   Update profile
// @route  PUT /api/auth/update-profile
// @access Private
const updateProfile = async (req, res) => {
  const { name, email } = req.body;
  const user = await User.findById(req.user._id);
  if (name) user.name = name;
  if (email) user.email = email;
  await user.save();
  res.json({ success: true, message: "Profile updated", user });
};

module.exports = { sendOtp, verifyOtp, getMe, updateProfile };
