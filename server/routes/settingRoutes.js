const express = require('express');
const router = express.Router();
const {
  getSettings,
  updateSettings
} = require('../controllers/settingController');
const { verifyToken } = require('../middleware/authMiddleware');
const { checkRole } = require('../middleware/roleMiddleware');

/**
 * @route   GET /api/settings
 * @desc    Get site settings
 * @access  Public
 */
router.get('/', getSettings);

/**
 * @route   PUT /api/settings
 * @desc    Update site settings
 * @access  Protected (Admin only)
 */
router.put(
  '/',
  verifyToken,
  checkRole(['Admin']),
  updateSettings
);

module.exports = router;
