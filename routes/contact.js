const express = require('express');
const router = express.Router();

// In-memory storage for form submissions (replace with database later)
let submissions = [];

// POST /contact
router.post('/', (req, res) => {
  const { name, email, phone, message } = req.body;

  // Basic validation
  if (!name || !email || !message) {
    return res.status(400).json({ error: 'Name, email, and message are required.' });
  }

  // Store submission
  const submission = {
    id: Date.now(),
    name,
    email,
    phone: phone || '',
    message,
    timestamp: new Date().toISOString()
  };

  submissions.push(submission);

  console.log('New contact form submission:', submission);

  res.status(200).json({ message: 'Form submitted successfully!' });
});

// GET /contact (optional: to retrieve submissions for admin purposes)
router.get('/', (req, res) => {
  res.json(submissions);
});

module.exports = router;
