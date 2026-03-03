const express = require('express');
const router = express.Router();
const {
  getAllCategories,
  createCategory,
  updateCategory,
  deleteCategory
} = require('../controllers/categoryController');
const { verifyToken } = require('../middleware/authMiddleware');
const { checkRole } = require('../middleware/roleMiddleware');

/**
 * @route   GET /api/categories
 * @desc    Get all categories
 * @access  Public
 */
router.get('/', getAllCategories);

/**
 * @route   POST /api/categories
 * @desc    Create a new category
 * @access  Protected (Editor, Admin)
 */
router.post(
  '/',
  verifyToken,
  checkRole(['Editor', 'Admin']),
  createCategory
);

/**
 * @route   PUT /api/categories/:id
 * @desc    Update a category
 * @access  Protected (Editor, Admin)
 */
router.put(
  '/:id',
  verifyToken,
  checkRole(['Editor', 'Admin']),
  updateCategory
);

/**
 * @route   DELETE /api/categories/:id
 * @desc    Delete a category
 * @access  Protected (Editor, Admin)
 */
router.delete(
  '/:id',
  verifyToken,
  checkRole(['Editor', 'Admin']),
  deleteCategory
);

module.exports = router;
