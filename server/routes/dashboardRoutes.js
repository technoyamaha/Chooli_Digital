const express = require('express');
const router = express.Router();
const { getDashboardStats } = require('../controllers/dashboardController');
const { verifyToken } = require('../middleware/authMiddleware');

/**
 * @route   GET /api/dashboard/stats
 * @desc    Get dashboard statistics (count posts, users, comments)
 * @access  Protected
 */
router.get('/stats', verifyToken, getDashboardStats);

module.exports = router;
