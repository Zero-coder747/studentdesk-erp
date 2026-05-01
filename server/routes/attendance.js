const express = require("express");
const router = express.Router();
const Attendance = require("../models/Attendance");
const User = require("../models/User"); // <-- NEW: Import the User model!

// @route   GET /api/attendance/:studentId
// (Your existing GET route stays here...)
router.get("/:studentId", async (req, res) => {
  try {
    const attendanceRecords = await Attendance.find({ student: req.params.studentId }).sort({ date: -1 });
    res.json(attendanceRecords);
  } catch (err) {
    console.error(err.message);
    res.status(500).send("Server Error fetching attendance");
  }
});


// ==========================================
// NEW ROUTE ADDED BELOW
// ==========================================

// @route   POST /api/attendance
// @desc    Tutor marks attendance for a student
// @access  Private (Tutor only)
router.post("/", async (req, res) => {
  try {
    const { studentEmail, subject, status } = req.body;

    // 1. Look up the student in the database using the provided email
    const studentUser = await User.findOne({ email: studentEmail, role: "student" });
    
    // 2. If no student is found, send an error back to React
    if (!studentUser) {
      return res.status(404).json({ msg: "No student found with this email address." });
    }

    // 3. If student is found, create the new attendance record using their MongoDB _id
    const newAttendance = new Attendance({
      student: studentUser._id, 
      subject,
      status // Must be exactly "Present" or "Absent" based on your schema
    });

    // 4. Save to MongoDB
    const savedAttendance = await newAttendance.save();
    res.json(savedAttendance);

  } catch (err) {
    console.error(err.message);
    res.status(500).send("Server Error while saving attendance");
  }
});

module.exports = router;