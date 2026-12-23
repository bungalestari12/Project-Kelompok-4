const express = require('express');
const router = express.Router();

const { tambahPemesanan } = require('../controller/pemesananController');
const validasiPemesanan = require('../middleware/validasiphotobook');

router.post('/', validasiPemesanan, tambahPemesanan);

module.exports = router;
