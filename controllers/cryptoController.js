const Crypto = require('../models/Crypto');

/* ── GET /api/crypto ─────────────────────────────── */
exports.getAllCrypto = async (req, res) => {
  try {
    const cryptos = await Crypto.find().sort({ marketCap: -1 });
    res.status(200).json({
      status: 'success',
      results: cryptos.length,
      data: { cryptos },
    });
  } catch (err) {
    res.status(500).json({ status: 'error', message: 'Server error.' });
  }
};

/* ── GET /api/crypto/gainers ─────────────────────── */
exports.getTopGainers = async (req, res) => {
  try {
    const gainers = await Crypto.find({ change24h: { $gt: 0 } })
      .sort({ change24h: -1 })
      .limit(10);
    res.status(200).json({
      status: 'success',
      results: gainers.length,
      data: { cryptos: gainers },
    });
  } catch (err) {
    res.status(500).json({ status: 'error', message: 'Server error.' });
  }
};

/* ── GET /api/crypto/new ─────────────────────────── */
exports.getNewListings = async (req, res) => {
  try {
    const newListings = await Crypto.find().sort({ addedAt: -1 }).limit(10);
    res.status(200).json({
      status: 'success',
      results: newListings.length,
      data: { cryptos: newListings },
    });
  } catch (err) {
    res.status(500).json({ status: 'error', message: 'Server error.' });
  }
};

/* ── POST /api/crypto (protected) ───────────────── */
exports.addCrypto = async (req, res) => {
  try {
    const { name, symbol, price, image, change24h, marketCap, volume } = req.body;

    if (!name || !symbol || price === undefined || change24h === undefined) {
      return res.status(400).json({
        status: 'error',
        message: 'Please provide name, symbol, price and 24h change.',
      });
    }

    // Check for duplicate symbol
    const existing = await Crypto.findOne({ symbol: symbol.toUpperCase() });
    if (existing) {
      return res.status(400).json({
        status: 'error',
        message: `A cryptocurrency with symbol "${symbol.toUpperCase()}" already exists.`,
      });
    }

    const crypto = await Crypto.create({
      name,
      symbol,
      price,
      image: image || '',
      change24h,
      marketCap: marketCap || 0,
      volume: volume || 0,
    });

    res.status(201).json({
      status: 'success',
      message: `${crypto.name} (${crypto.symbol}) added successfully.`,
      data: { crypto },
    });
  } catch (err) {
    if (err.name === 'ValidationError') {
      const message = Object.values(err.errors)
        .map((e) => e.message)
        .join('. ');
      return res.status(400).json({ status: 'error', message });
    }
    res.status(500).json({ status: 'error', message: 'Server error. Please try again.' });
  }
};
