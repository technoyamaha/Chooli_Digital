const express = require('express');
const router = express.Router();
const {
  getSocialLinks,
  updateSocialLink
} = require('../controllers/socialController');

const { verifyToken } = require('../middleware/authMiddleware');
const { checkRole } = require('../middleware/roleMiddleware');

router.get('/', getSocialLinks);

router.put(
  '/:id',
  verifyToken,
  checkRole(['Admin']),
  updateSocialLink
);

module.exports = router;
