const router = require('express').Router();
const bcrypt = require('bcryptjs');
const User = require('../models/User');

const publicUser = (u) => ({ id: u._id, name: u.name, email: u.email, phone: u.phone });

router.post('/signup', async (req, res) => {
  try {
    const { name, email, phone, password } = req.body;
    if (!name || !email || !phone || !password) return res.status(400).json({ message: 'All fields are required.' });
    if (password.length < 6) return res.status(400).json({ message: 'Password must be at least 6 characters.' });
    const normalizedEmail = email.trim().toLowerCase();
    if (await User.exists({ email: normalizedEmail })) return res.status(409).json({ message: 'Email already registered.' });
    const user = await User.create({ name: name.trim(), email: normalizedEmail, phone: phone.trim(), passwordHash: await bcrypt.hash(password, 12) });
    req.session.userId = user._id.toString();
    res.status(201).json({ user: publicUser(user), cart: [], wishlist: [], addresses: [], orders: [] });
  } catch (error) { res.status(500).json({ message: 'Could not create account.' }); }
});

router.post('/login', async (req, res) => {
  try {
    const { email, password } = req.body;
    const user = await User.findOne({ email: String(email || '').trim().toLowerCase() });
    if (!user || !(await bcrypt.compare(String(password || ''), user.passwordHash))) return res.status(401).json({ message: 'Incorrect email or password.' });
    req.session.userId = user._id.toString();
    res.json({ user: publicUser(user), cart: user.cart, wishlist: user.wishlist, addresses: user.addresses, orders: user.orders });
  } catch (error) { res.status(500).json({ message: 'Could not log in.' }); }
});

router.post('/logout', (req, res) => req.session.destroy(() => { res.clearCookie('greenly.sid'); res.json({ message: 'Logged out.' }); }));

router.get('/me', async (req, res) => {
  if (!req.session.userId) return res.json({ user: null, cart: [], wishlist: [], addresses: [], orders: [] });
  const user = await User.findById(req.session.userId);
  if (!user) return req.session.destroy(() => res.json({ user: null, cart: [], wishlist: [], addresses: [], orders: [] }));
  res.json({ user: publicUser(user), cart: user.cart, wishlist: user.wishlist, addresses: user.addresses, orders: user.orders });
});

module.exports = router;
