const express = require('express');
const protect = require('../middleware/auth');
const Reminder = require('../models/Reminder');

const router = express.Router();

// Create reminder
router.post('/', protect, async (req, res) => {
  const { jobId, email, reminderDate, message } = req.body;
  if (!email || !reminderDate) return res.status(400).json({ message: 'Email and reminder date required' });

  try {
    const newReminder = new Reminder({
      user: req.user,
      job: jobId,
      email,
      reminderDate,
      message,
    });

    await newReminder.save();
    res.status(201).json(newReminder);
  } catch (err) {
    res.status(500).json({ message: 'Failed to create reminder' });
  }
});

// Get all reminders for user
router.get('/', protect, async (req, res) => {
  try {
    const reminders = await Reminder.find({ user: req.user }).sort({ reminderDate: 1 });
    res.json(reminders);
  } catch (err) {
    res.status(500).json({ message: 'Server error' });
  }
});

module.exports = router;
