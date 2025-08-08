const mongoose = require('mongoose');

const ReminderSchema = new mongoose.Schema({
  user: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true },
  job: { type: mongoose.Schema.Types.ObjectId, ref: 'Job' },
  email: { type: String, required: true },
  reminderDate: { type: Date, required: true },
  message: { type: String },
  sent: { type: Boolean, default: false }
});

// Safe model export to avoid OverwriteModelError
module.exports = mongoose.models.Reminder || mongoose.model('Reminder', ReminderSchema);
