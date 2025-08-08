const Reminder = require('../models/Reminder');
const nodemailer = require('nodemailer');

const transporter = nodemailer.createTransport({
  service: 'gmail', // Or other service
  auth: {
    user: process.env.EMAIL_USER,
    pass: process.env.EMAIL_PASS,
  },
});

async function sendDueReminders() {
  const now = new Date();
  const dueReminders = await Reminder.find({ reminderDate: { $lte: now }, sent: false });

  for (const reminder of dueReminders) {
    const mailOptions = {
      from: process.env.EMAIL_USER,
      to: reminder.email,
      subject: 'Job Application Reminder',
      text: reminder.message || `Reminder for your job application scheduled at ${reminder.reminderDate}`,
    };

    try {
      await transporter.sendMail(mailOptions);
      reminder.sent = true;
      await reminder.save();
      console.log(`Reminder email sent to ${reminder.email}`);
    } catch (err) {
      console.error('Failed to send reminder email:', err);
    }
  }
}

module.exports = { sendDueReminders };
