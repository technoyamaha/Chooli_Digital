const express = require('express');
const router = express.Router();
const { uploadMedia, getAllMedia, deleteMedia } = require('../controllers/mediaController');
const { verifyToken } = require('../middleware/authMiddleware');
const { checkRole } = require('../middleware/roleMiddleware');
const upload = require('../middleware/uploadMiddleware');

router.post('/upload', verifyToken, upload.single('file'), uploadMedia);
router.get('/', verifyToken, getAllMedia);
router.delete('/:filename', verifyToken, checkRole(['Editor', 'Admin']), deleteMedia);

module.exports = router;
