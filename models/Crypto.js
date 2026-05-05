const mongoose = require('mongoose');

const cryptoSchema = new mongoose.Schema(
  {
    name: {
      type: String,
      required: [true, 'Cryptocurrency name is required'],
      trim: true,
    },
    symbol: {
      type: String,
      required: [true, 'Symbol is required'],
      uppercase: true,
      trim: true,
      unique: true,
    },
    price: {
      type: Number,
      required: [true, 'Price is required'],
      min: [0, 'Price cannot be negative'],
    },
    image: {
      type: String,
      default: '',
      trim: true,
    },
    change24h: {
      type: Number,
      required: [true, '24h change percentage is required'],
      default: 0,
    },
    marketCap: {
      type: Number,
      default: 0,
      min: [0, 'Market cap cannot be negative'],
    },
    volume: {
      type: Number,
      default: 0,
      min: [0, 'Volume cannot be negative'],
    },
    addedAt: {
      type: Date,
      default: Date.now,
    },
  },
  { timestamps: true }
);

module.exports = mongoose.model('Crypto', cryptoSchema);
