const mongoose = require('mongoose');

const addressSchema = new mongoose.Schema({
  name: { type: String, required: true, trim: true },
  phone: { type: String, required: true, trim: true },
  line: { type: String, required: true, trim: true },
  city: { type: String, required: true, trim: true },
  state: { type: String, required: true, trim: true },
  pin: { type: String, required: true, trim: true }
}, { timestamps: true });

const cartItemSchema = new mongoose.Schema({
  productId: { type: String, required: true },
  qty: { type: Number, min: 1, default: 1 }
}, { _id: false });

const orderSchema = new mongoose.Schema({
  orderNumber: { type: String, required: true },
  items: [{ productId: String, name: String, icon: String, price: Number, qty: Number }],
  address: addressSchema,
  payment: { type: String, enum: ['cod', 'card', 'upi'], default: 'cod' },
  subtotal: Number,
  delivery: Number,
  discount: Number,
  total: Number,
  status: { type: String, default: 'Order placed' }
}, { timestamps: true });

const userSchema = new mongoose.Schema({
  name: { type: String, required: true, trim: true },
  email: { type: String, required: true, unique: true, lowercase: true, trim: true },
  phone: { type: String, required: true, trim: true },
  passwordHash: { type: String, required: true },
  cart: { type: [cartItemSchema], default: [] },
  wishlist: { type: [String], default: [] },
  addresses: { type: [addressSchema], default: [] },
  orders: { type: [orderSchema], default: [] }
}, { timestamps: true });

module.exports = mongoose.model('User', userSchema);
