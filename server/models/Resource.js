const mongoose = require("mongoose");

const ResourceSchema = new mongoose.Schema({
  title: { type: String, required: true },
  subject: { type: String, required: true },
  fileUrl: { type: String, required: true }, // The secure link from Cloudinary
  date: { type: Date, default: Date.now }
});

module.exports = mongoose.model("Resource", ResourceSchema);