const express = require('express');
const router = express.Router();
const accountController = require('../controllers/accountController');


const { protect } = require('../middlewares/authMiddleware');


router.post('/create', protect, accountController.createAccount);
router.get('/:id', protect, accountController.getAccount)
router.get("/name-enquiry/:number", accountController.nameEnquiry);
router.get("/balance/:number", accountController.getBalance);
router.get("/all", protect,  accountController.getAccounts);


module.exports = router;