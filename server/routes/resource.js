const express = require("express");
const router = express.Router();
const multer = require("multer");
const { CloudinaryStorage } = require("multer-storage-cloudinary");
const cloudinary = require("cloudinary").v2;
const Resource = require("../models/Resource");

// 1. Configure Cloudinary with your .env credentials
cloudinary.config({
  cloud_name: process.env.CLOUDINARY_CLOUD_NAME,
  api_key: process.env.CLOUDINARY_API_KEY,
  api_secret: process.env.CLOUDINARY_API_SECRET,
});

// 2. Set up the Multer "Storage Engine"
const storage = new CloudinaryStorage({
  cloudinary: cloudinary,
  params: {
    folder: "studentdesk_notes",
    resource_type: "auto", // IMPORTANT: "auto" allows PDFs and ZIPs, not just images!
  },
});
const upload = multer({ storage: storage });

// @route   POST /api/resources
// @desc    Upload a file and save details to MongoDB
router.post("/", upload.single("file"), async (req, res) => {
  try {
    const newResource = new Resource({
      title: req.body.title,
      subject: req.body.subject,
      fileUrl: req.file.path, // Cloudinary magically puts the secure URL here!
    });

    const savedResource = await newResource.save();
    res.json(savedResource);
  } catch (err) {
    console.error("Upload error:", err);
    res.status(500).json({ msg: "Server Error during upload" });
  }
});

// @route   GET /api/resources
// @desc    Get all resources for students to download
router.get("/", async (req, res) => {
  try {
    const resources = await Resource.find().sort({ date: -1 });
    res.json(resources);
  } catch (err) {
    res.status(500).send("Server Error");
  }
});

module.exports = router;