const express = require('express');
const router = express.Router();
const nibbsByPhoenixController = require('../controllers/nibbsByPhoenixController')


const { protect } = require("../middlewares/authMiddleware");
router.post('/onboard', nibbsByPhoenixController.onboard)
router.post("/insertBvn", protect, nibbsByPhoenixController.createBvn);
router.post("/account/create", protect, nibbsByPhoenixController.createNibssAccount);
router.get("/account/name-enquiry/:accountNumber", protect, nibbsByPhoenixController.nameEnquiry);
router.post("/transfer", protect, nibbsByPhoenixController.transferFunds);
router.get("/auth/token", nibbsByPhoenixController.getToken);


module.exports = router;