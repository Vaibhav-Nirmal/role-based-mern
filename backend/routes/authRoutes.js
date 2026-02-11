const express = require("express");
const {
  registerUser,
  loginUser,
  googleLogin,
  updateProfile,   // New controller function
  getAllStudents,  // New controller function
} = require("../controllers/authController");

const authMiddleware = require("../middleware/authMiddleware");

const router = express.Router();

// Public Routes
router.post("/register", registerUser);
router.post("/login", loginUser);
router.post("/google-login", googleLogin);

// Protected Routes (Login garjecha ahe)
// 1. Route for Student to update their profile
router.put("/update-profile", authMiddleware, updateProfile);

// 2. Route for Educator to get all students list
router.get("/students", authMiddleware, getAllStudents);

module.exports = router;