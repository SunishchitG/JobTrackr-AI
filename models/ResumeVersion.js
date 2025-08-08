const mongoose = require('mongoose');

const ResumeVersionSchema = new mongoose.Schema({
  user: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true },
  job: { type: mongoose.Schema.Types.ObjectId, ref: 'Job', required: true },
  versionName: { type: String, default: 'Untitled Version' },
  resumeText: { type: String, required: true }, // Plain text of tailored resume
  aiSuggestions: { type: String }, // AI suggestions text
  createdAt: { type: Date, default: Date.now }
});

// Safe model export to avoid OverwriteModelError
module.exports = mongoose.models.ResumeVersion || mongoose.model('ResumeVersion', ResumeVersionSchema);
