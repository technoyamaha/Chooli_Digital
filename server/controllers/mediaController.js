const fs = require('fs');
const path = require('path');
const { promisify } = require('util');

const readdir = promisify(fs.readdir);
const stat = promisify(fs.stat);
const unlink = promisify(fs.unlink);

const uploadsDir = path.join(__dirname, '../uploads');

/**
 * Upload media file (handled by Multer middleware)
 * Requirements: 5.2, 5.3
 */
const uploadMedia = async (req, res, next) => {
  try {
    if (!req.file) {
      const error = new Error('No file uploaded');
      error.statusCode = 400;
      throw error;
    }

    // Return file metadata
    res.status(201).json({
      success: true,
      file: {
        filename: req.file.filename,
        originalName: req.file.originalname,
        mimetype: req.file.mimetype,
        size: req.file.size,
        path: `/uploads/${req.file.filename}`,
        uploadedAt: new Date()
      }
    });
  } catch (error) {
    next(error);
  }
};

/**
 * Get all media files with pagination
 * Requirements: 31.1-31.4
 */
const getAllMedia = async (req, res, next) => {
  try {
    const page = parseInt(req.query.page) || 1;
    const limit = parseInt(req.query.limit) || 20;
    const offset = (page - 1) * limit;

    // Read all files from uploads directory
    const files = await readdir(uploadsDir);
    
    // Filter out .gitkeep and get file stats
    const fileStats = await Promise.all(
      files
        .filter(file => file !== '.gitkeep')
        .map(async (file) => {
          const filePath = path.join(uploadsDir, file);
          const stats = await stat(filePath);
          
          return {
            filename: file,
            path: `/uploads/${file}`,
            size: stats.size,
            uploadedAt: stats.birthtime,
            mimetype: getMimeType(file)
          };
        })
    );

    // Sort by upload date (newest first)
    fileStats.sort((a, b) => b.uploadedAt - a.uploadedAt);

    // Paginate
    const totalFiles = fileStats.length;
    const totalPages = Math.ceil(totalFiles / limit);
    const paginatedFiles = fileStats.slice(offset, offset + limit);

    res.status(200).json({
      success: true,
      files: paginatedFiles,
      pagination: {
        currentPage: page,
        totalPages,
        totalFiles,
        limit
      }
    });
  } catch (error) {
    next(error);
  }
};

/**
 * Delete media file (Editor+ only)
 * Requirements: 31.3
 */
const deleteMedia = async (req, res, next) => {
  try {
    const { filename } = req.params;

    // Validate filename (prevent directory traversal)
    if (filename.includes('..') || filename.includes('/') || filename.includes('\\')) {
      const error = new Error('Invalid filename');
      error.statusCode = 400;
      throw error;
    }

    const filePath = path.join(uploadsDir, filename);

    // Check if file exists
    if (!fs.existsSync(filePath)) {
      const error = new Error('File not found');
      error.statusCode = 404;
      throw error;
    }

    // Don't allow deleting .gitkeep
    if (filename === '.gitkeep') {
      const error = new Error('Cannot delete system files');
      error.statusCode = 403;
      throw error;
    }

    // Delete the file
    await unlink(filePath);

    res.status(200).json({
      success: true,
      message: 'File deleted successfully'
    });
  } catch (error) {
    next(error);
  }
};

/**
 * Helper function to determine MIME type from file extension
 */
const getMimeType = (filename) => {
  const ext = path.extname(filename).toLowerCase();
  const mimeTypes = {
    '.jpg': 'image/jpeg',
    '.jpeg': 'image/jpeg',
    '.png': 'image/png',
    '.gif': 'image/gif',
    '.webp': 'image/webp'
  };
  return mimeTypes[ext] || 'application/octet-stream';
};

module.exports = {
  uploadMedia,
  getAllMedia,
  deleteMedia
};
