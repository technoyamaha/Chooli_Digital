const express = require('express');
const router = express.Router();
const { uploadMedia, getAllMedia, deleteMedia } = require('../controllers/mediaController');
const { verifyToken } = require('../middleware/authMiddleware');
const { checkRole } = require('../middleware/roleMiddleware');
const upload = require('../middleware/uploadMiddleware');

/**
 * POST /api/media/upload
 * Upload a media file
 * Protected: Authenticated users only
 * Requirements: 5.1-5.5
 */
router.post('/upload', verifyToken, upload.single('file'), uploadMedia);

/**
 * GET /api/media
 * Get all media files with pagination
 * Protected: Authenticated users only
 * Requirements: 31.1-31.4
 */
router.get('/', verifyToken, getAllMedia);

/**
 * DELETE /api/media/:filename
 * Delete a media file
 * Protected: Editor and Admin only
 * Requirements: 31.3
 */
router.delete('/:filename', verifyToken, checkRole(['Editor', 'Admin']), deleteMedia);

module.exports = router;
