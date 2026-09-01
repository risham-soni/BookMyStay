const express = require("express");
const router = express.Router();
const wrapAsync = require("../utils/wrapAsync.js");
const authController = require("../controllers/auth.js");
const { authenticateToken } = require("../middleware.js");

router.post("/signup", wrapAsync(authController.signup));
router.post("/login", wrapAsync(authController.login));
router.get("/me", authenticateToken, wrapAsync(authController.getCurrentUser));

module.exports = router;
