const mongoose = require("mongoose");

const QuerySchema = new mongoose.Schema({
  studentName: { type: String, required: true },
  subject: { type: String, required: true },
  instructor: { type: String, required: true }, // Links the question to a specific tutor
  question: { type: String, required: true },
  answer: { type: String, default: "" },
  status: { type: String, default: "Pending" },
  date: { type: Date, default: Date.now }
});

module.exports = mongoose.model("Query", QuerySchema);