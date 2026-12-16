const express = require('express');
const router = express.Router();

const { hapusPemesanan } = require('../controller/pemesananController');
const auth = require('../middleware/middleware/middleware/middleware/auth');

router.delete('/:id', auth, hapusPemesanan);

module.exports = router;