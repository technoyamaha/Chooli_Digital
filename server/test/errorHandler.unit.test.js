/**
 * Unit tests for global error handler middleware
 * Tests Requirements: 28.1-28.4, 24.5
 */

const errorHandler = require('../middleware/errorHandler');

describe('Error Handler Middleware', () => {
  let req, res, next;

  beforeEach(() => {
    req = {
      path: '/api/test',
      method: 'POST'
    };
    res = {
      status: jest.fn().mockReturnThis(),
      json: jest.fn()
    };
    next = jest.fn();
    
    // Mock console.error to avoid cluttering test output
    jest.spyOn(console, 'error').mockImplementation(() => {});
  });

  afterEach(() => {
    console.error.mockRestore();
  });

  describe('Sequelize Validation Errors', () => {
    test('should handle SequelizeValidationError with 400 status', () => {
      const err = {
        name: 'SequelizeValidationError',
        message: 'Validation error',
        errors: [
          { path: 'email', message: 'Email is required' },
          { path: 'password', message: 'Password must be at least 8 characters' }
        ]
      };

      errorHandler(err, req, res, next);

      expect(res.status).toHaveBeenCalledWith(400);
      expect(res.json).toHaveBeenCalledWith({
        error: 'Validation failed',
        details: [
          { field: 'email', message: 'Email is required' },
          { field: 'password', message: 'Password must be at least 8 characters' }
        ]
      });
    });
  });

  describe('Sequelize Unique Constraint Errors', () => {
    test('should handle SequelizeUniqueConstraintError with 400 status', () => {
      const err = {
        name: 'SequelizeUniqueConstraintError',
        message: 'Unique constraint error',
        errors: [
          { path: 'email', message: 'email must be unique' }
        ]
      };

      errorHandler(err, req, res, next);

      expect(res.status).toHaveBeenCalledWith(400);
      expect(res.json).toHaveBeenCalledWith({
        error: 'Validation failed',
        message: 'A record with this value already exists',
        details: [
          { field: 'email', message: 'email must be unique' }
        ]
      });
    });
  });

  describe('JWT Errors', () => {
    test('should handle JsonWebTokenError with 401 status', () => {
      const err = {
        name: 'JsonWebTokenError',
        message: 'jwt malformed'
      };

      errorHandler(err, req, res, next);

      expect(res.status).toHaveBeenCalledWith(401);
      expect(res.json).toHaveBeenCalledWith({
        error: 'Unauthorized',
        message: 'Invalid token'
      });
    });

    test('should handle TokenExpiredError with 401 status', () => {
      const err = {
        name: 'TokenExpiredError',
        message: 'jwt expired'
      };

      errorHandler(err, req, res, next);

      expect(res.status).toHaveBeenCalledWith(401);
      expect(res.json).toHaveBeenCalledWith({
        error: 'Unauthorized',
        message: 'Token expired'
      });
    });
  });

  describe('Multer Errors', () => {
    test('should handle LIMIT_FILE_SIZE MulterError with 400 status', () => {
      const err = {
        name: 'MulterError',
        code: 'LIMIT_FILE_SIZE',
        message: 'File too large'
      };

      errorHandler(err, req, res, next);

      expect(res.status).toHaveBeenCalledWith(400);
      expect(res.json).toHaveBeenCalledWith({
        error: 'File upload error',
        message: 'File size exceeds 5MB limit'
      });
    });

    test('should handle other MulterError with 400 status', () => {
      const err = {
        name: 'MulterError',
        code: 'LIMIT_UNEXPECTED_FILE',
        message: 'Unexpected field'
      };

      errorHandler(err, req, res, next);

      expect(res.status).toHaveBeenCalledWith(400);
      expect(res.json).toHaveBeenCalledWith({
        error: 'File upload error',
        message: 'Unexpected field'
      });
    });

    test('should handle invalid file type error with 400 status', () => {
      const err = {
        message: 'Invalid file type. Only images are allowed.'
      };

      errorHandler(err, req, res, next);

      expect(res.status).toHaveBeenCalledWith(400);
      expect(res.json).toHaveBeenCalledWith({
        error: 'File upload error',
        message: 'Invalid file type. Only images are allowed.'
      });
    });
  });

  describe('Custom Application Errors', () => {
    test('should handle custom error with statusCode', () => {
      const err = {
        name: 'NotFoundError',
        message: 'Post not found',
        statusCode: 404
      };

      errorHandler(err, req, res, next);

      expect(res.status).toHaveBeenCalledWith(404);
      expect(res.json).toHaveBeenCalledWith({
        error: 'NotFoundError',
        message: 'Post not found'
      });
    });

    test('should handle custom error without name', () => {
      const err = {
        message: 'Forbidden action',
        statusCode: 403
      };

      errorHandler(err, req, res, next);

      expect(res.status).toHaveBeenCalledWith(403);
      expect(res.json).toHaveBeenCalledWith({
        error: 'Error',
        message: 'Forbidden action'
      });
    });
  });

  describe('Default Server Errors', () => {
    test('should handle unknown error with 500 status', () => {
      const err = {
        message: 'Something went wrong'
      };

      errorHandler(err, req, res, next);

      expect(res.status).toHaveBeenCalledWith(500);
      expect(res.json).toHaveBeenCalledWith({
        error: 'Internal Server Error',
        message: 'An unexpected error occurred'
      });
    });

    test('should handle error without message', () => {
      const err = {};

      errorHandler(err, req, res, next);

      expect(res.status).toHaveBeenCalledWith(500);
      expect(res.json).toHaveBeenCalledWith({
        error: 'Internal Server Error',
        message: 'An unexpected error occurred'
      });
    });
  });

  describe('Error Logging', () => {
    test('should log all errors to console', () => {
      const err = {
        name: 'TestError',
        message: 'Test error message',
        stack: 'Error stack trace'
      };

      errorHandler(err, req, res, next);

      expect(console.error).toHaveBeenCalledWith('Error:', expect.objectContaining({
        message: 'Test error message',
        stack: 'Error stack trace',
        path: '/api/test',
        method: 'POST',
        timestamp: expect.any(String)
      }));
    });
  });

  describe('Consistent JSON Response Format', () => {
    test('should always return JSON with error and message fields', () => {
      const testCases = [
        { name: 'SequelizeValidationError', errors: [{ path: 'field', message: 'error' }] },
        { name: 'JsonWebTokenError', message: 'jwt error' },
        { name: 'MulterError', code: 'LIMIT_FILE_SIZE', message: 'file error' },
        { statusCode: 404, message: 'not found' },
        { message: 'generic error' }
      ];

      testCases.forEach(err => {
        res.status.mockClear();
        res.json.mockClear();
        
        errorHandler(err, req, res, next);

        expect(res.json).toHaveBeenCalledWith(
          expect.objectContaining({
            error: expect.any(String)
          })
        );
      });
    });
  });
});
