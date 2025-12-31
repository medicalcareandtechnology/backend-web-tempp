const express = require('express');
const router = express.Router();
const Contact = require('../models/contact');

router.post('/contact', async (req, res) => {
  try {
    const { name, email, phone, message } = req.body;

    const data = new Contact({ name, email, phone, message });
    await data.save();

    res.status(201).json({
      success: true,
      message: "Contact saved successfully"
    });
  } catch (err) {
    console.error(err);
    res.status(500).json({ success: false });
  }
});

module.exports = router;
