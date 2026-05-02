const express = require("express");
const router = express.Router();
const Query = require("../models/Query");

// Get all queries
router.get("/", async (req, res) => {
  try {
    const queries = await Query.find().sort({ date: -1 });
    res.json(queries);
  } catch (err) {
    res.status(500).send("Server Error");
  }
});

// Student asks a question
router.post("/", async (req, res) => {
  try {
    const newQuery = new Query({
      studentName: req.body.studentName,
      subject: req.body.subject,
      instructor: req.body.instructor,
      question: req.body.question,
    });
    const savedQuery = await newQuery.save();
    res.json(savedQuery);
  } catch (err) {
    res.status(500).send("Server Error");
  }
});

// Tutor answers a question
router.put("/:id", async (req, res) => {
  try {
    let query = await Query.findById(req.params.id);
    if (!query) return res.status(404).json({ msg: "Query not found" });

    query.answer = req.body.answer;
    query.status = "Answered";

    await query.save();
    res.json(query);
  } catch (err) {
    res.status(500).send("Server Error");
  }
});

module.exports = router;