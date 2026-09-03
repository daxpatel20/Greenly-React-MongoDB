const router = require('express').Router();
const bcrypt = require('bcryptjs');
const User = require('../models/User');

const publicUser = (u) => ({ id: u._id, name: u.name, email: u.email, phone: u.phone });
const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
const phonePattern = /^[0-9]{10}$/;

router.post('/signup', async (req, res) => {
  try {
    const name = String(req.body.name || '').trim();
    const email = String(req.body.email || '').trim().toLowerCase();
    const phone = String(req.body.phone || '').replace(/\s+/g, '');
    const password = String(req.body.password || '');

    if (!name || !email || !phone || !password) return res.status(400).json({ message: 'Please fill all fields.' });
    if (name.length < 2) return res.status(400).json({ message: 'Please enter your full name.' });
    if (!emailPattern.test(email)) return res.status(400).json({ message: 'Please enter a valid email address.' });
    if (!phonePattern.test(phone)) return res.status(400).json({ message: 'Phone number must contain exactly 10 digits.' });
    if (password.length < 6) return res.status(400).json({ message: 'Password must be at least 6 characters.' });
    if (await User.exists({ email })) return res.status(409).json({ message: 'This email is already registered. Please login.' });

    const user = await User.create({ name, email, phone, passwordHash: await bcrypt.hash(password, 12) });
    req.session.userId = user._id.toString();
    await new Promise((resolve, reject) => req.session.save(err => err ? reject(err) : resolve()));
    res.status(201).json({ user: publicUser(user), cart: [], wishlist: [], addresses: [], orders: [] });
  } catch (error) {
    if (error?.code === 11000) return res.status(409).json({ message: 'This email is already registered. Please login.' });
    console.error('Signup error:', error.message);
    res.status(500).json({ message: 'Could not create account. Please try again.' });
  }
});

router.post('/login', async (req, res) => {
  try {
    const email = String(req.body.email || '').trim().toLowerCase();
    const password = String(req.body.password || '');
    if (!email || !password) return res.status(400).json({ message: 'Email and password are required.' });
    if (!emailPattern.test(email)) return res.status(400).json({ message: 'Please enter a valid email address.' });

    const user = await User.findOne({ email });
    if (!user || !(await bcrypt.compare(password, user.passwordHash))) return res.status(401).json({ message: 'Incorrect email or password.' });
    req.session.userId = user._id.toString();
    await new Promise((resolve, reject) => req.session.save(err => err ? reject(err) : resolve()));
    res.json({ user: publicUser(user), cart: user.cart, wishlist: user.wishlist, addresses: user.addresses, orders: user.orders });
  } catch (error) {
    console.error('Login error:', error.message);
    res.status(500).json({ message: 'Could not log in. Please try again.' });
  }
});

router.post('/logout', (req, res) => req.session.destroy(() => { res.clearCookie('greenly.sid'); res.json({ message: 'Logged out.' }); }));

router.get('/me', async (req, res) => {
  try {
    if (!req.session.userId) return res.json({ user: null, cart: [], wishlist: [], addresses: [], orders: [] });
    const user = await User.findById(req.session.userId);
    if (!user) return req.session.destroy(() => res.json({ user: null, cart: [], wishlist: [], addresses: [], orders: [] }));
    res.json({ user: publicUser(user), cart: user.cart, wishlist: user.wishlist, addresses: user.addresses, orders: user.orders });
  } catch (error) {
    res.status(500).json({ message: 'Could not load your account.' });
  }
});

module.exports = router;
