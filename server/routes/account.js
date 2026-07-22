const router = require('express').Router();
const User = require('../models/User');
const auth = require('../middleware/auth');
router.use(auth);

router.put('/profile', async (req, res) => {
  const { name, phone } = req.body;
  const user = await User.findByIdAndUpdate(req.session.userId, { name: String(name || '').trim(), phone: String(phone || '').trim() }, { returnDocument: 'after', runValidators: true });
  res.json({ user: { id: user._id, name: user.name, email: user.email, phone: user.phone } });
});

router.put('/cart', async (req, res) => {
  const cart = Array.isArray(req.body.cart) ? req.body.cart.filter(i => i.productId && Number(i.qty) > 0).map(i => ({ productId: i.productId, qty: Number(i.qty) })) : [];
  const user = await User.findByIdAndUpdate(req.session.userId, { cart }, { returnDocument: 'after' });
  res.json({ cart: user.cart });
});

router.put('/wishlist', async (req, res) => {
  const wishlist = [...new Set(Array.isArray(req.body.wishlist) ? req.body.wishlist : [])];
  const user = await User.findByIdAndUpdate(req.session.userId, { wishlist }, { returnDocument: 'after' });
  res.json({ wishlist: user.wishlist });
});

router.post('/addresses', async (req, res) => {
  const user = await User.findById(req.session.userId);
  user.addresses.push(req.body);
  await user.save();
  res.status(201).json({ addresses: user.addresses });
});

router.delete('/addresses/:id', async (req, res) => {
  const user = await User.findById(req.session.userId);
  user.addresses.pull(req.params.id);
  await user.save();
  res.json({ addresses: user.addresses });
});

router.post('/orders', async (req, res) => {
  const user = await User.findById(req.session.userId);
  const order = { ...req.body, orderNumber: `GM-${Date.now().toString(36).toUpperCase()}` };
  user.orders.unshift(order);
  user.cart = [];
  await user.save();
  res.status(201).json({ order: user.orders[0], orders: user.orders, cart: [] });
});

module.exports = router;
