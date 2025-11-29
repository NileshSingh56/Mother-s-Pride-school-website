const express = require('express');
const Enrollment = require('../models/Enrollment');
const { adminAuth } = require('../middleware/auth');

const router = express.Router();

// Create enrollment (public)
router.post('/', async (req, res) => {
  try {
    const requiredFields = ['studentName', 'email', 'phone', 'courseTitle'];
    const missing = requiredFields.filter((field) => !req.body[field]);

    if (missing.length) {
      return res.status(400).json({ message: `Missing fields: ${missing.join(', ')}` });
    }

    const enrollment = new Enrollment(req.body);
    await enrollment.save();
    res.status(201).json({ message: 'Enrollment submitted successfully', enrollment });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

// Get enrollments (admin)
router.get('/', adminAuth, async (req, res) => {
  try {
    const { status } = req.query;
    const filter = status ? { status } : {};
    const enrollments = await Enrollment.find(filter).sort({ createdAt: -1 });
    res.json(enrollments);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

// Update enrollment status (admin)
router.put('/:id/status', adminAuth, async (req, res) => {
  try {
    const { status } = req.body;
    const enrollment = await Enrollment.findByIdAndUpdate(
      req.params.id,
      { status },
      { new: true, runValidators: true }
    );

    if (!enrollment) {
      return res.status(404).json({ message: 'Enrollment not found' });
    }

    res.json(enrollment);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

module.exports = router;







