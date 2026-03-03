const express = require('express');
const router = express.Router();
const {
  getAllPosts,
  getPostBySlug,
  getPostById,
  createPost,
  updatePost,
  deletePost
} = require('../controllers/postController');
const { verifyToken } = require('../middleware/authMiddleware');
const { checkRole } = require('../middleware/roleMiddleware');

/**
 * @route   GET /api/posts
 * @desc    Get all posts with pagination and filtering
 * @access  Public (but can be filtered by status/author)
 */
router.get('/', getAllPosts);

/**
 * @route   GET /api/posts/slug/:slug
 * @desc    Get post by slug
 * @access  Public
 */
router.get('/slug/:slug', getPostBySlug);

/**
 * @route   GET /api/posts/:id
 * @desc    Get post by ID
 * @access  Protected (for editing)
 */
router.get('/:id', verifyToken, getPostById);

/**
 * @route   POST /api/posts
 * @desc    Create a new post
 * @access  Protected (Author, Editor, Admin)
 */
router.post(
  '/',
  verifyToken,
  checkRole(['Author', 'Editor', 'Admin']),
  createPost
);

/**
 * @route   PUT /api/posts/:id
 * @desc    Update a post
 * @access  Protected (Author can edit own posts, Editor/Admin can edit all)
 */
router.put(
  '/:id',
  verifyToken,
  checkRole(['Author', 'Editor', 'Admin']),
  updatePost
);

/**
 * @route   DELETE /api/posts/:id
 * @desc    Delete a post
 * @access  Protected (Author can delete own posts, Editor/Admin can delete all)
 */
router.delete(
  '/:id',
  verifyToken,
  checkRole(['Author', 'Editor', 'Admin']),
  deletePost
);

module.exports = router;
