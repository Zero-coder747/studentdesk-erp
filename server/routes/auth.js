const express = require("express");
const router = express.Router();
const bcrypt = require("bcryptjs");
const jwt = require("jsonwebtoken");
const User = require("../models/User");

// @route   POST /api/auth/register
// @desc    Register a new user
// @access  Public
router.post("/register", async (req, res) => {
  const { name, email, password, role, phone } = req.body;

  try {
    // 1. Check if user already exists
    let user = await User.findOne({ email });
    if (user) {
      return res.status(400).json({ msg: "User already exists" });
    }

    // 2. Create new user object
    user = new User({
      name,
      email,
      password,
      role,
      phone,
    });

    // 3. Encrypt the password (Hash it)
    const salt = await bcrypt.genSalt(10);
    user.password = await bcrypt.hash(password, salt);

    // 4. Save to Database
    await user.save();

    // 5. Generate a Token (JWT) so they are logged in immediately
    const payload = {
      user: {
        id: user.id,
        role: user.role,
      },
    };

    jwt.sign(
      payload,
      "secret_token_key", // In production, this goes in .env
      { expiresIn: 360000 },
      (err, token) => {
        if (err) throw err;
        res.json({ token });
      }
    );
  } catch (err) {
    console.error(err.message);
    res.status(500).send("Server Error");
  }
});

// @route   POST /api/auth/login
// @desc    Authenticate user & get token
// @access  Public
router.post("/login", async (req, res) => {
  const { email, password } = req.body;

  try {
    // 1. Check if user exists
    let user = await User.findOne({ email });
    if (!user) {
      return res.status(400).json({ msg: "Invalid Credentials" });
    }

    // 2. Check password matches
    const isMatch = await bcrypt.compare(password, user.password);
    if (!isMatch) {
      return res.status(400).json({ msg: "Invalid Credentials" });
    }

    // 3. Return Token
    const payload = {
      user: {
        id: user.id,
        role: user.role,
      },
    };

    // @route   GET /api/auth/tutors
// @desc    Get all users who are registered as tutors for the Q&A dropdown
router.get("/tutors", async (req, res) => {
  try {
    // Finds all tutors and excludes their passwords for security
    const User = require("../models/User"); // Ensure your User model is imported at the top
    const tutors = await User.find({ role: "tutor" }).select("-password");
    res.json(tutors);
  } catch (err) {
    console.error(err.message);
    res.status(500).send("Server Error");
  }
});

    jwt.sign(
      payload,
      "secret_token_key",
      { expiresIn: 360000 },
      (err, token) => {
        if (err) throw err;
        res.json({ token });
      }
    );
  } catch (err) {
    console.error(err.message);
    res.status(500).send("Server Error");
  }
});

module.exports = router;

