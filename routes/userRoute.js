const express = require("express");
const router = express.Router();
const { userController } = require("../controllers/userController");
const { protect } = require("../middlewares/authMiddleware");

// Register new user (creates BVN + NIBSS account)
router.post("/register", userController.register);

router.post("/login", userController.login);

// Get user profile
router.get("/profile", protect, userController.getProfile);

// Set or update transaction PIN (requires auth)
router.post("/set-pin", protect, userController.setTransactionPin);

module.exports = router;
