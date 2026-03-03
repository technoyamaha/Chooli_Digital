const express = require('express');
const router = express.Router();
const {
  getAllTags,
  createTag,
  updateTag,
  deleteTag
} = require('../controllers/tagController');
const { verifyToken } = require('../middleware/authMiddleware');
const { checkRole } = require('../middleware/roleMiddleware');

/**
 * @route   GET /api/tags
 * @desc    Get all tags
 * @access  Public
 */
router.get('/', getAllTags);

/**
 * @route   POST /api/tags
 * @desc    Create a new tag
 * @access  Protected (Editor, Admin)
 */
router.post(
  '/',
  verifyToken,
  checkRole(['Editor', 'Admin']),
  createTag
);

/**
 * @route   PUT /api/tags/:id
 * @desc    Update a tag
 * @access  Protected (Editor, Admin)
 */
router.put(
  '/:id',
  verifyToken,
  checkRole(['Editor', 'Admin']),
  updateTag
);

/**
 * @route   DELETE /api/tags/:id
 * @desc    Delete a tag
 * @access  Protected (Editor, Admin)
 */
router.delete(
  '/:id',
  verifyToken,
  checkRole(['Editor', 'Admin']),
  deleteTag
);

module.exports = router;
