const express = require("express");
const router = express.Router();
const mongoose = require("mongoose");
const Result = require("../models/Result");
const User = require("../models/User"); // <-- NEW: Import the User model!

// ... (Your existing GET route stays right here) ...
// @route   GET /api/results/:studentId
// @desc    Get all exam results for a specific student
// @access  Private (or Public for now)
router.get("/:studentId", async (req, res) => {
  try {
    // Force the incoming string to be a true MongoDB ObjectId
    const studentObjectId = new mongoose.Types.ObjectId(req.params.studentId.trim());

    // Search the database using the converted ObjectId
    const results = await Result.find({ student: studentObjectId }).sort({ date: -1 });
    
    res.json(results);
  } catch (err) {
    console.error("Error in GET /api/results:", err.message);
    res.status(500).send("Server Error fetching results");
  }
});


// @route   POST /api/results
// @desc    Tutor uploads exam marks for a student
// @access  Private (Tutor only)
router.post("/", async (req, res) => {
  try {
    const { studentEmail, subject, marks, totalMarks } = req.body;

    // 1. Look up the student in the database using the provided email
    const studentUser = await User.findOne({ email: studentEmail, role: "student" });
    
    // 2. If no student is found, send an error back to React
    if (!studentUser) {
      return res.status(404).json({ msg: "No student found with this email address." });
    }

    // 3. If student is found, create the new result using their MongoDB _id
    const newResult = new Result({
      student: studentUser._id, // Links directly to the student's account
      subject,
      marks,
      totalMarks
    });

    // 4. Save to MongoDB
    const savedResult = await newResult.save();
    res.json(savedResult);

  } catch (err) {
    console.error(err.message);
    res.status(500).send("Server Error while saving result");
  }
});

module.exports = router;