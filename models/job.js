const mongoose = require('mongoose');

const JobSchema = new mongoose.Schema({
  user: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true },
  company: { type: String, required: true },
  title: { type: String, required: true },
  deadline: { type: Date, required: true },
  stage: { 
    type: String,
    enum: ['Applied', 'Phone Screen', 'Interview', 'Offer', 'Rejected'],
    default: 'Applied'
  },
  createdAt: { type: Date, default: Date.now }
});

// Safe model export to avoid OverwriteModelError
module.exports = mongoose.models.Job || mongoose.model('Job', JobSchema);
