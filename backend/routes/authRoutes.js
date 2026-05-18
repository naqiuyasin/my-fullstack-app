const express = require('express');
const router = express.Router();
const authController = require('../controllers/authController');
const validateMiddleware = require('../middleware/validateMiddleware');

// User Registration Route
router.post('/register', validateMiddleware.validateUserInput, authController.registerUser);

// User Login Route
router.post('/login', validateMiddleware.validateUserInput, authController.loginUser);

module.exports = router;