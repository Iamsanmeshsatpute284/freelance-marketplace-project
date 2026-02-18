const express = require("express");
const router = express.Router();
const Application = require("../models/Application");
const Job = require("../models/Job");

// Apply to job
router.post("/", async (req, res) => {
  try {
    const { jobId, applicantEmail } = req.body;

    const jobExists = await Job.findById(jobId);
    if (!jobExists) {
      return res.status(404).json({ message: "Job not found" });
    }

    const newApplication = new Application({
      job: jobId,
      applicantEmail,
    });

    await newApplication.save();

    res.status(201).json({
      message: "Applied successfully",
      application: newApplication,
    });
  } catch (err) {
    res.status(500).json({ message: "Error applying" });
  }
});

// Get all applications
router.get("/", async (req, res) => {
  try {
    const applications = await Application.find().populate("job");
    res.json(applications);
  } catch (err) {
    res.status(500).json({ message: "Error fetching applications" });
  }
});

module.exports = router;
