const express = require('express');
const router = express.Router();

const { logout } = require('../middleware/auth');

router.post('/', logout);

module.exports = router;
