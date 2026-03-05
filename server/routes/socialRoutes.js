const express = require('express');
const router = express.Router();
const {
  getSocialLinks,
  updateSocialLink, createSocialLink,
  deleteSocialLink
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

router.post(
  '/',
  verifyToken,
  checkRole(['Admin']),
  createSocialLink
);

router.delete(
  '/:id',
  verifyToken,
  checkRole(['Admin']),
  deleteSocialLink
);

module.exports = router;
