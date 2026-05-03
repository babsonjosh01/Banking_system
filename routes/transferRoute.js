const express = require('express');
const router = express.Router();
const { transfer } = require('../controllers/transferController');

const { protect } = require('../middlewares/authMiddleware')


router.post('/', protect, transfer)


module.exports = router