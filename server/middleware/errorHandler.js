/**
 * Global Error Handler Middleware
 * Handles all errors and returns consistent JSON responses
 * Requirements: 28.1-28.4, 24.5
 */

const errorHandler = (err, req, res, next) => {
  // Log all errors to console (Requirement 28.1)
  console.error('Error:', {
    message: err.message,
    stack: err.stack,
    path: req.path,
    method: req.method,
    timestamp: new Date().toISOString()
  });

  // Sequelize validation errors (400)
  if (err.name === 'SequelizeValidationError') {
    return res.status(400).json({
      error: 'Validation failed',
      details: err.errors.map(e => ({
        field: e.path,
        message: e.message
      }))
    });
  }

  // Sequelize unique constraint errors (400)
  if (err.name === 'SequelizeUniqueConstraintError') {
    return res.status(400).json({
      error: 'Validation failed',
      message: 'A record with this value already exists',
      details: err.errors.map(e => ({
        field: e.path,
        message: `${e.path} must be unique`
      }))
    });
  }

  if (err.message && err.message.includes("max_allowed_packet")) {
    return res.status(413).json({
      error: "Payload Too Large",
      message:
        "Page content is bigger than MySQL max_allowed_packet. Increase max_allowed_packet or remove embedded/base64 images from the page content.",
    });
  }

  // JWT errors (401)
  if (err.name === 'JsonWebTokenError') {
    return res.status(401).json({
      error: 'Unauthorized',
      message: 'Invalid token'
    });
  }

  if (err.name === 'TokenExpiredError') {
    return res.status(401).json({
      error: 'Unauthorized',
      message: 'Token expired'
    });
  }

  // Multer file upload errors (400)
  if (err.name === 'MulterError') {
    if (err.code === 'LIMIT_FILE_SIZE') {
      return res.status(400).json({
        error: 'File upload error',
        message: 'File size exceeds 5MB limit'
      });
    }
    return res.status(400).json({
      error: 'File upload error',
      message: err.message
    });
  }

  // Custom file filter errors from Multer (400)
  if (err.message && err.message.includes('Invalid file type')) {
    return res.status(400).json({
      error: 'File upload error',
      message: err.message
    });
  }

  // Custom application errors with statusCode
  if (err.statusCode) {
    return res.status(err.statusCode).json({
      error: err.name || 'Error',
      message: err.message
    });
  }

  // Default server error (500)
  res.status(500).json({
    error: 'Internal Server Error',
    message: err.message || 'An unexpected error occurred'
  });
};


module.exports = errorHandler;
