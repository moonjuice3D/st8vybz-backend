// server.js — STR8 VYBZ backend
// Run with: node server.js
// Requires a .env file (see .env.example) with STRIPE_SECRET_KEY set.

require('dotenv').config();
const express = require('express');
const cors = require('cors');
const path = require('path');

const productsRouter = require('./routes/products');
const checkoutRouter = require('./routes/checkout');
const waitlistRouter = require('./routes/waitlist');

const app = express();
const PORT = process.env.PORT || 4242;

app.use(cors());

// Stripe webhook needs the raw body, so it's mounted BEFORE express.json()
app.use('/api/checkout/webhook', express.raw({ type: 'application/json' }));
app.use(express.json());

// Serve the frontend statically (optional — you can also host frontend separately)
app.use(express.static(path.join(__dirname, '..', 'frontend')));

app.use('/api/products', productsRouter);
app.use('/api/checkout', checkoutRouter);
app.use('/api/waitlist', waitlistRouter);

app.get('/api/health', (req, res) => {
  res.json({ status: 'ok', service: 'str8vybz-backend' });
});

app.listen(PORT, () => {
  console.log(`STR8 VYBZ backend running on http://localhost:${PORT}`);
});
