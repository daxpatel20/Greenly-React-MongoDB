const router = require('express').Router();
const Testimonial = require('../models/Testimonial');
const User = require('../models/User');
const auth = require('../middleware/auth');

router.get('/', async (_req, res) => {
  try {
    const testimonials = await Testimonial.find({ approved: true })
      .sort({ createdAt: -1 })
      .limit(12)
      .lean();
    res.json({ testimonials });
  } catch (error) {
    res.status(500).json({ message: 'Unable to load testimonials.' });
  }
});

router.post('/', auth, async (req, res) => {
  try {
    const user = await User.findById(req.session.userId).select('name');
    if (!user) return res.status(401).json({ message: 'Please login again.' });

    const role = String(req.body.role || 'Greenly Customer').trim();
    const message = String(req.body.message || '').trim();
    const rating = Number(req.body.rating || 5);

    if (message.length < 10) {
      return res.status(400).json({ message: 'Testimonial must contain at least 10 characters.' });
    }

    const testimonial = await Testimonial.create({
      user: user._id,
      name: user.name,
      role,
      message,
      rating
    });

    res.status(201).json({ testimonial });
  } catch (error) {
    res.status(400).json({ message: error.message || 'Unable to add testimonial.' });
  }
});

module.exports = router;
