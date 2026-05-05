require('dotenv').config();
const mongoose = require('mongoose');
const Crypto = require('./models/Crypto');

const cryptoData = [
  { name: 'Bitcoin',     symbol: 'BTC',  price: 879031.94, change24h:  0.33, marketCap: 17600000000000, volume: 232200000000, addedAt: new Date('2023-01-01') },
  { name: 'Ethereum',    symbol: 'ETH',  price:  25851.56, change24h:  0.33, marketCap:  3100000000000, volume:  81900000000, addedAt: new Date('2023-01-02') },
  { name: 'Tether',      symbol: 'USDT', price:     11.20, change24h: -0.01, marketCap:  2100000000000, volume: 999000000000, addedAt: new Date('2023-01-03') },
  { name: 'XRP',         symbol: 'XRP',  price:     15.58, change24h:  0.05, marketCap:   962500000000, volume:  12800000000, addedAt: new Date('2023-01-04') },
  { name: 'BNB',         symbol: 'BNB',  price:   6921.99, change24h: -0.24, marketCap:   934600000000, volume:   8400000000, addedAt: new Date('2023-01-05') },
  { name: 'USDC',        symbol: 'USDC', price:     11.20, change24h:  0.00, marketCap:   864900000000, volume: 556400000000, addedAt: new Date('2023-01-06') },
  { name: 'Solana',      symbol: 'SOL',  price:    941.42, change24h: -0.07, marketCap:   542600000000, volume:  29600000000, addedAt: new Date('2023-01-07') },
  { name: 'TRON',        symbol: 'TRX',  price:      3.73, change24h:  2.17, marketCap:   354200000000, volume:   7400000000, addedAt: new Date('2023-01-08') },
  { name: 'Dogecoin',    symbol: 'DOGE', price:      1.22, change24h: -0.04, marketCap:   207200000000, volume:  14100000000, addedAt: new Date('2023-01-09') },
  { name: 'Hyperliquid', symbol: 'HYPE', price:    466.03, change24h:  1.74, marketCap:   118900000000, volume:   2300000000, addedAt: new Date('2024-02-05') },
  { name: 'Cardano',     symbol: 'ADA',  price:      9.13, change24h:  3.14, marketCap:    31900000000, volume:    489000000, addedAt: new Date('2023-01-10') },
  { name: 'Avalanche',   symbol: 'AVAX', price:    600.14, change24h:  4.55, marketCap:    25000000000, volume:    678000000, addedAt: new Date('2023-06-01') },
  { name: 'Chainlink',   symbol: 'LINK', price:    232.60, change24h:  2.90, marketCap:    14500000000, volume:    456000000, addedAt: new Date('2023-07-15') },
  { name: 'Polkadot',    symbol: 'DOT',  price:    133.45, change24h: -1.50, marketCap:    17600000000, volume:    234000000, addedAt: new Date('2023-08-20') },
  { name: 'Uniswap',     symbol: 'UNI',  price:    160.14, change24h:  6.80, marketCap:    12300000000, volume:    345000000, addedAt: new Date('2024-01-10') },
  { name: 'Sui',         symbol: 'SUI',  price:     85.17, change24h: 11.20, marketCap:     8500000000, volume:    212000000, addedAt: new Date('2024-04-01') },
  { name: 'Virtual',     symbol: 'VIRTUAL', price:  12.63, change24h: 7.85, marketCap:     2100000000, volume:     98000000, addedAt: new Date('2024-04-29') },
];

const seed = async () => {
  try {
    await mongoose.connect(process.env.MONGO_URI);
    console.log('✅ MongoDB connected');

    await Crypto.deleteMany({});
    console.log('🗑️  Cleared existing crypto data');

    const inserted = await Crypto.insertMany(cryptoData);
    console.log(`🌱 Seeded ${inserted.length} cryptocurrencies successfully`);

    inserted.forEach((c) =>
      console.log(`   • ${c.name} (${c.symbol}) — GHS ${c.price.toLocaleString()}`)
    );
  } catch (err) {
    console.error('❌ Seeding failed:', err.message);
  } finally {
    await mongoose.disconnect();
    console.log('🔌 MongoDB disconnected');
    process.exit(0);
  }
};

seed();
