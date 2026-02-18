const mongoose = require("mongoose");

const reviewSchema = new mongoose.Schema({
  job: { type: mongoose.Schema.Types.ObjectId, ref: "Job" },
  reviewer: String,
  rating: Number,
  comment: String,
});

module.exports = mongoose.model("Review", reviewSchema);
