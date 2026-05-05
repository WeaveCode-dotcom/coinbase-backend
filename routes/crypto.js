const express = require('express');
const router = express.Router();
const cryptoController = require('../controllers/cryptoController');
const { protect } = require('../middleware/auth');

// Public routes
router.get('/', cryptoController.getAllCrypto);
router.get('/gainers', cryptoController.getTopGainers);
router.get('/new', cryptoController.getNewListings);

// Protected route — requires valid JWT
router.post('/', protect, cryptoController.addCrypto);

module.exports = router;
