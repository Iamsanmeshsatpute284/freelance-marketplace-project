const express = require("express");
const router = express.Router();
const Stripe = require("stripe");
const Order = require("../models/Order");

const stripe = Stripe(process.env.STRIPE_SECRET_KEY);

// Create Checkout Session
router.post("/create-checkout-session", async (req, res) => {
  try {
    const { jobId, amount, clientEmail } = req.body;

    const session = await stripe.checkout.sessions.create({
      payment_method_types: ["card"],
      mode: "payment",
      line_items: [
        {
          price_data: {
            currency: "inr",
            product_data: {
              name: "Freelance Job Payment",
            },
            unit_amount: amount * 100,
          },
          quantity: 1,
        },
      ],
      success_url: "http://localhost:5173/success",
      cancel_url: "http://localhost:5173/cancel",
    });

    // Create order in DB
    const newOrder = new Order({
      job: jobId,
      clientEmail,
      amount,
      status: "Pending",
    });

    await newOrder.save();

    res.json({ id: session.id });

  } catch (error) {
    console.error(error);
    res.status(500).json({ message: "Stripe error" });
  }
});

module.exports = router;
