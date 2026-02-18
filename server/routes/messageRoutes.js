const express = require("express");
const router = express.Router();
const Message = require("../models/Message");

router.post("/", async (req, res) => {
  const { sender, receiver, text } = req.body;

  const newMessage = new Message({ sender, receiver, text });
  await newMessage.save();

  res.json(newMessage);
});

router.get("/:email", async (req, res) => {
  const messages = await Message.find({
    $or: [
      { sender: req.params.email },
      { receiver: req.params.email },
    ],
  });

  res.json(messages);
});

module.exports = router;
