const express = require('express');
const router = express.Router();
const {
  getSettings,
  updateSettings
} = require('../controllers/settingController');
const { verifyToken } = require('../middleware/authMiddleware');
const { checkRole } = require('../middleware/roleMiddleware');

router.get('/', getSettings);
router.put(
  '/',
  verifyToken,
  checkRole(['Admin']),
  updateSettings
);

module.exports = router;
