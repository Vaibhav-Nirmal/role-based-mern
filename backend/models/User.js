const mongoose = require("mongoose");

const userSchema = new mongoose.Schema(
  {
    name: {
      type: String,
      required: true,
    },
    email: {
      type: String,
      required: true,
      unique: true,
    },
    password: {
      type: String,
      required: false, // Optional for Google users
    },
    // 1. Role field: This will distinguish between Educator and Student
    // Even if you manually add the Educator, the system needs this field to check permissions.
    role: {
      type: String,
      enum: ["student", "educator"],
      default: "student", // Any new registration will be a student by default
    },
    // 2. Profile field: Extra information that students can edit later
    profile: {
      phone: { type: String, default: "" },
      address: { type: String, default: "" },
      bio: { type: String, default: "" },
      qualification: { type: String, default: "" }, // Example for students
    },
    authType: {
      type: String,
      enum: ["local", "google"],
      default: "local",
    },
  },
  { timestamps: true } // Automatically adds createdAt and updatedAt fields
);

module.exports = mongoose.model("User", userSchema);