const express = require('express');
const router = express.Router();
const {
  getAllComments,
  getCommentsByPost,
  createComment,
  updateCommentStatus,
  deleteComment
} = require('../controllers/commentController');
const { verifyToken } = require('../middleware/authMiddleware');
const { checkRole } = require('../middleware/roleMiddleware');

/**
 * @route   GET /api/comments
 * @desc    Get all comments with optional status filtering
 * @access  Protected (Editor, Admin)
 */
router.get(
  '/',
  verifyToken,
  checkRole(['Editor', 'Admin']),
  getAllComments
);

/**
 * @route   GET /api/comments/post/:postId
 * @desc    Get comments by post with optional status filtering
 * @access  Public (but can be filtered by status)
 */
router.get('/post/:postId', getCommentsByPost);

/**
 * @route   POST /api/comments
 * @desc    Create a new comment
 * @access  Protected (authenticated users)
 */
router.post(
  '/',
  verifyToken,
  createComment
);

/**
 * @route   PATCH /api/comments/:id/status
 * @desc    Update comment status (approve/reject)
 * @access  Protected (Editor, Admin)
 */
router.patch(
  '/:id/status',
  verifyToken,
  checkRole(['Editor', 'Admin']),
  updateCommentStatus
);

/**
 * @route   DELETE /api/comments/:id
 * @desc    Delete a comment
 * @access  Protected (Editor, Admin)
 */
router.delete(
  '/:id',
  verifyToken,
  checkRole(['Editor', 'Admin']),
  deleteComment
);

module.exports = router;
