const express = require('express');
const protect = require('../middleware/auth');
const Job = require('../models/job');


const router = express.Router();

// Get all user's jobs
router.get('/', protect, async (req, res) => {
  try {
    const jobs = await Job.find({ user: req.user }).sort({ deadline: 1 });
    res.json(jobs);
  } catch (err) {
    res.status(500).json({ message: 'Server Error' });
  }
});

// Add job
router.post('/', protect, async (req, res) => {
  const { company, title, deadline, stage } = req.body;
  try {
    const newJob = new Job({ user: req.user, company, title, deadline, stage });
    await newJob.save();
    res.status(201).json(newJob);
  } catch (err) {
    res.status(500).json({ message: 'Server Error' });
  }
});

// Update job
router.put('/:id', protect, async (req, res) => {
  try {
    let job = await Job.findOne({ _id: req.params.id, user: req.user });
    if (!job) return res.status(404).json({ message: 'Job not found' });

    const { company, title, deadline, stage } = req.body;
    job.company = company || job.company;
    job.title = title || job.title;
    job.deadline = deadline || job.deadline;
    job.stage = stage || job.stage;

    await job.save();
    res.json(job);
  } catch (err) {
    res.status(500).json({ message: 'Server Error' });
  }
});

// Delete job
router.delete('/:id', protect, async (req, res) => {
  try {
    let job = await Job.findOneAndDelete({ _id: req.params.id, user: req.user });
    if (!job) return res.status(404).json({ message: 'Job not found' });

    res.json({ message: 'Job removed' });
  } catch (err) {
    res.status(500).json({ message: 'Server Error' });
  }
});

module.exports = router;
