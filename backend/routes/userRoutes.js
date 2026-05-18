const express = require('express');
const router = express.Router();
const { getUserProfile } = require('../controllers/userController');
const { authenticateJWT } = require('../middleware/authMiddleware');

// GET /api/profile - Get user profile
router.get('/profile', authenticateJWT, getUserProfile);

module.exports = router;