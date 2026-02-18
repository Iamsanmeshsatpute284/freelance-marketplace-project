const express = require("express");
const router = express.Router();
const Review = require("../models/Review");

router.post("/", async (req, res) => {
  const { jobId, reviewer, rating, comment } = req.body;

  const review = new Review({
    job: jobId,
    reviewer,
    rating,
    comment,
  });

  await review.save();

  res.json(review);
});

router.get("/:jobId", async (req, res) => {
  const reviews = await Review.find({ job: req.params.jobId });
  res.json(reviews);
});

module.exports = router;
