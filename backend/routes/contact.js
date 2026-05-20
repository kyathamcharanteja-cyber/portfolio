const express = require('express');
const router = express.Router();
const mongoose = require('mongoose');

// ===== MESSAGE SCHEMA =====
const messageSchema = new mongoose.Schema({
  name:    { type: String, required: true, trim: true },
  email:   { type: String, required: true, trim: true, lowercase: true },
  subject: { type: String, trim: true, default: 'No subject' },
  message: { type: String, required: true, trim: true },
  createdAt: { type: Date, default: Date.now }
});

const Message = mongoose.model('Message', messageSchema);

// POST /api/contact
router.post('/', async (req, res) => {
  try {
    const { name, email, subject, message } = req.body;

    if (!name || !email || !message) {
      return res.status(400).json({ success: false, message: 'Name, email and message are required.' });
    }

    const msg = new Message({ name, email, subject, message });
    await msg.save();

    console.log(`📧 Message from: ${name} (${email})`);
    res.status(201).json({ success: true, message: 'Message received!' });

  } catch (err) {
    console.error(err);
    res.status(500).json({ success: false, message: 'Server error. Try again later.' });
  }
});

module.exports = router;
