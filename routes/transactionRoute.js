const express = require('express');
const router = express.Router();
const { protect } = require('../middlewares/authMiddleware')

const transactionController = require('../controllers/transactionController')

router.post("/transfer", protect, transactionController.transfer);
router.get("/transaction/:id", transactionController.getTransactionStatus);


module.exports = router;
