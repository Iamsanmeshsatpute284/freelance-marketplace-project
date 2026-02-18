const express = require("express");
const router = express.Router();
const Order = require("../models/Order");

router.post("/", async (req, res) => {
  const { jobId, clientEmail } = req.body;

  const order = new Order({
    job: jobId,
    clientEmail,
  });

  await order.save();
  res.json({ message: "Order created", order });
});

router.put("/:id", async (req, res) => {
  const { status } = req.body;

  const updated = await Order.findByIdAndUpdate(
    req.params.id,
    { status },
    { new: true }
  );

  res.json(updated);
});

router.get("/", async (req, res) => {
  const orders = await Order.find().populate("job");
  res.json(orders);
});

module.exports = router;
