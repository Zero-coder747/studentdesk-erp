const express = require("express");
const dotenv = require("dotenv");
const cors = require("cors");
const mongoose = require("mongoose");

dotenv.config();
const app = express();

// Middleware
app.use(express.json()); // Allows server to accept JSON data
app.use(cors()); // Allows React to connect

//Define Routes
app.use("/api/auth", require("./routes/auth"));
app.use("/api/results", require("./routes/results"));
app.use("/api/attendance", require("./routes/attendance"));
app.use("/api/resources", require("./routes/resource"));
app.use("/api/queries", require("./routes/queries"));

// Test Route
app.get("/", (req, res) => {
  res.send("API is Running Successfully!");
});

// Database Connection
mongoose
  .connect(process.env.MONGO_URI)
  .then(() => console.log("MongoDB Connected"))
  .catch((err) => console.log(err));

const PORT = process.env.PORT || 5000;
app.listen(PORT, () => console.log(`Server running on port ${PORT}`));