// const express = require('express');
// const router = express.Router();
// const {
//   getAllPages,
//   getPageById,
//   getPageBySlug,
//   createPage,
//   updatePage,
//   deletePage
// } = require('../controllers/pageController');
// const { verifyToken } = require('../middleware/authMiddleware');
// const { checkRole } = require('../middleware/roleMiddleware');

// router.get('/', getAllPages);
// router.get('/:id', verifyToken, checkRole(['Editor', 'Admin']), getPageById);
// router.get('/slug/:slug', getPageBySlug);
// router.post(
//   '/',
//   verifyToken,
//   checkRole(['Editor', 'Admin']),
//   createPage
// );
// router.put(
//   '/:id',
//   verifyToken,
//   checkRole(['Editor', 'Admin']),
//   updatePage
// );
// router.delete(
//   '/:id',
//   verifyToken,
//   checkRole(['Editor', 'Admin']),
//   deletePage
// );

// module.exports = router;


const express = require('express');
const router = express.Router();
const {
  getAllPages,
  getPageById,
  getPageBySlug,
  createPage,
  updatePage,
  deletePage
} = require('../controllers/pageController');
const { verifyToken } = require('../middleware/authMiddleware');
const { checkRole } = require('../middleware/roleMiddleware');

/**
 * @route   GET /api/pages
 * @desc    Get all pages with pagination and filtering
 * @access  Public
 */
router.get('/', getAllPages);

/**
 * @route   GET /api/pages/slug/:slug
 * @desc    Get page by slug
 * @access  Public
 */
router.get('/slug/:slug', getPageBySlug);

/**
 * @route   GET /api/pages/:id
 * @desc    Get page by ID
 * @access  Protected (Editor, Admin)
 */
router.get('/:id', verifyToken, checkRole(['Editor', 'Admin']), getPageById);

/**
 * @route   POST /api/pages
 * @desc    Create a new page
 * @access  Protected (Editor, Admin)
 */
router.post(
  '/',
  verifyToken,
  checkRole(['Editor', 'Admin']),
  createPage
);

/**
 * @route   PUT /api/pages/:id
 * @desc    Update a page
 * @access  Protected (Editor, Admin)
 */
router.put(
  '/:id',
  verifyToken,
  checkRole(['Editor', 'Admin']),
  updatePage
);

/**
 * @route   DELETE /api/pages/:id
 * @desc    Delete a page
 * @access  Protected (Editor, Admin)
 */
router.delete(
  '/:id',
  verifyToken,
  checkRole(['Editor', 'Admin']),
  deletePage
);

module.exports = router;