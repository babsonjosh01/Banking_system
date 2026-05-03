const express = require('express');
const router = express.Router();
const authController = require('../controllers/authController')
const validateBvn = require('../controllers/validationController')
const validateNin = require('../controllers/validationController')
const validationController = require('../controllers/validationController')

router.post("/validateBvn", validationController.validateBvn);
router.post("/validateNin", validationController.validateNin);

module.exports = router