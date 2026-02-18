const express = require("express");
const router = express.Router();
const Job = require("../models/Job");
const authMiddleware = require("../middleware/authMiddleware");

// ===========================
// CREATE JOB
// ===========================
router.post("/", authMiddleware, async (req, res) => {
  try {
    const { title, description, budget, location } = req.body;

    const newJob = new Job({
      title,
      description,
      budget,
      location,
      createdBy: req.user.id,
    });

    await newJob.save();

    res.status(201).json({
      message: "Job created successfully",
      job: newJob,
    });

  } catch (error) {
    console.error("JOB CREATE ERROR:", error);
    res.status(500).json({ message: "Server error" });
  }
});

// ===========================
// GET ALL JOBS
// ===========================
router.get("/", async (req, res) => {
  try {
    const jobs = await Job.find().populate("createdBy", "name email");
    res.json(jobs);
  } catch (error) {
    console.error("JOB FETCH ERROR:", error);
    res.status(500).json({ message: "Server error" });
  }
});

module.exports = router;
