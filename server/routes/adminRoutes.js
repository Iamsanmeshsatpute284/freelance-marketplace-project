const express = require("express");
const router = express.Router();
const User = require("../models/User");
const Job = require("../models/Job");
const Order = require("../models/Order");

const verifyToken = require("../middleware/authMiddleware");
const adminMiddleware = require("../middleware/adminMiddleware");

// Get all users
router.get("/users", verifyToken, adminMiddleware, async (req, res) => {
  const users = await User.find();
  res.json(users);
});

// Get all jobs
router.get("/jobs", verifyToken, adminMiddleware, async (req, res) => {
  const jobs = await Job.find();
  res.json(jobs);
});

// Delete user
router.delete("/users/:id", verifyToken, adminMiddleware, async (req, res) => {
  await User.findByIdAndDelete(req.params.id);
  res.json({ message: "User deleted" });
});

module.exports = router;
