require("dotenv").config();

const express = require("express");
const mongoose = require("mongoose");
const cors = require("cors");

const app = express(); // ✅ app defined FIRST
const adminRoutes = require("./routes/adminRoutes");
app.use("/api/admin", adminRoutes);
const paymentRoutes = require("./routes/paymentRoutes");
app.use("/api/payment", paymentRoutes);

const webhookRoutes = require("./routes/webhookRoutes");
app.use("/api", webhookRoutes);


const messageRoutes = require("./routes/messageRoutes");
app.use("/api/messages", messageRoutes);


const reviewRoutes = require("./routes/reviewRoutes");
app.use("/api/reviews", reviewRoutes);


// Middleware
app.use(cors());
app.use(express.json());

// Connect MongoDB
mongoose.connect("mongodb://127.0.0.1:27017/freelanceDB")
  .then(() => console.log("MongoDB Connected"))
  .catch((err) => console.log(err));

// Routes
const authRoutes = require("./routes/auth");
const jobRoutes = require("./routes/jobRoutes");
const applicationRoutes = require("./routes/applicationRoutes");
const orderRoutes = require("./routes/orderRoutes");
app.use("/api/orders", orderRoutes);


app.use("/api/auth", authRoutes);
app.use("/api/jobs", jobRoutes);
app.use("/api/applications", applicationRoutes);

// Start Server
app.listen(5000, () => {
  console.log("Server running on port 5000");
});

const path = require("path");

if (process.env.NODE_ENV === "production") {
  app.use(express.static(path.join(__dirname, "../client/dist")));

  app.get("*", (req, res) => {
    res.sendFile(path.join(__dirname, "../client/dist/index.html"));
  });
}
