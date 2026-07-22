require('dotenv').config();
const path = require('path');
const express = require('express');
const session = require('express-session');
const MongoStore = require('connect-mongo');
const mongoose = require('mongoose');

const app = express();
const PORT = process.env.PORT || 5000;
const MONGODB_URI = process.env.MONGODB_URI || 'mongodb://127.0.0.1:27017/greenly_market';

app.use(express.json());
app.use(express.urlencoded({ extended: true }));
app.use(session({
  name: 'greenly.sid',
  secret: process.env.SESSION_SECRET || 'greenly-development-secret',
  resave: false,
  saveUninitialized: false,
  store: MongoStore.create({ mongoUrl: MONGODB_URI }),
  cookie: { httpOnly: true, sameSite: 'lax', secure: false, maxAge: 7 * 24 * 60 * 60 * 1000 }
}));

app.use('/api/auth', require('./server/routes/auth'));
app.use('/api/account', require('./server/routes/account'));
app.use('/api/testimonials', require('./server/routes/testimonials'));
app.get('/api/health', (_, res) => res.json({ ok: true }));

const clientDist = path.join(__dirname, 'client', 'dist');
app.use(express.static(clientDist));
app.use((req, res, next) => req.path.startsWith('/api') ? next() : res.sendFile(path.join(clientDist, 'index.html')));

mongoose.connect(MONGODB_URI)
  .then(async () => {
    await require('./server/seedTestimonials')();
    app.listen(PORT, () => console.log(`Greenly Market running at http://localhost:${PORT}`));
  })
  .catch(error => { console.error('MongoDB connection failed:', error.message); process.exit(1); });
