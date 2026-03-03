const express = require('express');
const router = express.Router();
const {
  getAllUsers,
  getUserById,
  createUser,
  updateUser,
  deleteUser
} = require('../controllers/userController');
const { verifyToken } = require('../middleware/authMiddleware');
const { checkRole } = require('../middleware/roleMiddleware');

/**
 * @route   GET /api/users
 * @desc    Get all users with pagination and role filtering
 * @access  Protected (Admin only)
 */
router.get(
  '/',
  verifyToken,
  checkRole(['Admin']),
  getAllUsers
);

/**
 * @route   GET /api/users/:id
 * @desc    Get user by ID
 * @access  Protected (Admin only)
 */
router.get(
  '/:id',
  verifyToken,
  checkRole(['Admin']),
  getUserById
);

/**
 * @route   POST /api/users
 * @desc    Create a new user
 * @access  Protected (Admin only)
 */
router.post(
  '/',
  verifyToken,
  checkRole(['Admin']),
  createUser
);

/**
 * @route   PUT /api/users/:id
 * @desc    Update a user
 * @access  Protected (Admin only)
 */
router.put(
  '/:id',
  verifyToken,
  checkRole(['Admin']),
  updateUser
);

/**
 * @route   DELETE /api/users/:id
 * @desc    Delete a user
 * @access  Protected (Admin only)
 */
router.delete(
  '/:id',
  verifyToken,
  checkRole(['Admin']),
  deleteUser
);

module.exports = router;
