const express = require('express');
const router = express.Router();

// Correct import for OpenAI in CommonJS
const OpenAI = require('openai').default;

const openai = new OpenAI({
  apiKey: process.env.OPENAI_API_KEY,
});

// Multer setup for file uploads (memory storage)
const multer = require('multer');
const upload = multer({ storage: multer.memoryStorage() });

// POST /api/resume/tailor
// Accepts two files: 'resume' and 'jobDescription'
router.post(
  '/tailor',
  upload.fields([
    { name: 'resume', maxCount: 1 },
    { name: 'jobDescription', maxCount: 1 },
  ]),
  async (req, res) => {
    try {
      const resumeFile = req.files['resume']?.[0];
      const jobDescFile = req.files['jobDescription']?.[0];

      if (!resumeFile || !jobDescFile) {
        return res.status(400).json({
          message: 'Both resume and job description files are required.',
        });
      }

      // Convert file buffers to strings (assuming UTF-8 encoding)
      const resumeText = resumeFile.buffer.toString('utf8');
      const jobDescText = jobDescFile.buffer.toString('utf8');

      // Prepare messages for OpenAI chat completion
      const messages = [
        {
          role: 'system',
          content:
            'You are an AI assistant that helps tailor resumes to better match job descriptions.',
        },
        {
          role: 'user',
          content: `Here is a resume:\n${resumeText}\n\nHere is the job description:\n${jobDescText}\n\nPlease suggest ways to improve the resume to better fit the job description.`,
        },
      ];

      // Call OpenAI API
      const completion = await openai.chat.completions.create({
        model: 'gpt-4o-mini', // Or use whichever model you prefer
        messages: messages,
        temperature: 0.7,
      });

      const suggestions = completion.choices[0].message.content;

      // Return suggestions in JSON response
      return res.json({ suggestions });
    } catch (error) {
      console.error('Error tailoring resume:', error);
      return res.status(500).json({
        message: 'Failed to tailor resume with AI.',
        error: error.message,
      });
    }
  }
);

module.exports = router;
