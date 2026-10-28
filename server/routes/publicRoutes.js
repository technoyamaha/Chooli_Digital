const express = require('express');
const router = express.Router();
const {
  getRecentPosts,
  getPostsByCategory,
  getAllPosts,
  getPostBySlug
} = require('../controllers/postController');
const { getPageBySlug, getAllPages } = require('../controllers/pageController');

/**
 * @route   GET /api/public/posts/recent
 * @desc    Get 10 most recent published posts (homepage)
 * @access  Public
 */
router.get('/posts/recent', getRecentPosts);

/**
 * @route   GET /api/public/posts
 * @desc    Get all published posts with pagination (blog list)
 * @access  Public
 */
router.get('/posts', (req, res, next) => {
  // Force status to published for public access
  req.query.status = 'published';
  getAllPosts(req, res, next);
});

/**
 * @route   GET /api/public/posts/slug/:slug
 * @desc    Get single published post by slug
 * @access  Public
 */
router.get('/posts/slug/:slug', getPostBySlug);

/**
 * @route   GET /api/public/pages/slug/:slug
 * @desc    Get single published page by slug
 * @access  Public
 */
router.get('/pages/slug/:slug', getPageBySlug);
router.get('/pages/slug', getPageBySlug);

/**
 * @route   GET /api/public/pages
 * @desc    Get all published pages
 * @access  Public
 */
router.get('/pages', (req, res, next) => {
  // Force status to published for public access
  req.query.status = 'published';
  getAllPages(req, res, next);
});

/**
 * @route   GET /api/public/posts/category/:slug
 * @desc    Get posts filtered by category slug
 * @access  Public
 */
router.get('/posts/category/:slug', getPostsByCategory);

module.exports = router;
