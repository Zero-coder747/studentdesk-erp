const mongoose = require("mongoose");

const UserSchema = new mongoose.Schema({
  name: {
    type: String,
    required: true,
  },
  email: {
    type: String,
    required: true,
    unique: true, // No two people can have the same email
  },
  password: {
    type: String,
    required: true,
  },
  role: {
    type: String,
    enum: ["tutor", "student", "parent"], // Only these 3 roles allowed
    default: "student",
  },
  phone: {
    type: String,
    required: false,
  },
  // We will add more fields later (like parent_id), but this is enough for Login
  createdAt: {
    type: Date,
    default: Date.now,
  },
});

module.exports = mongoose.model("User", UserSchema);