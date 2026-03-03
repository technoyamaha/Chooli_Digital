/**
 * Check if user has required role
 * @param {string[]} allowedRoles - Array of allowed roles
 * @returns {Function} - Express middleware function
 */
const checkRole = (allowedRoles) => {
  return (req, res, next) => {
    // Ensure user is authenticated (should be set by authMiddleware)
    if (!req.user) {
      return res.status(401).json({
        error: 'Authentication Error',
        message: 'User not authenticated'
      });
    }

    // Check if user's role is in the allowed roles
    if (!allowedRoles.includes(req.user.role)) {
      return res.status(403).json({
        error: 'Authorization Error',
        message: 'Insufficient permissions'
      });
    }

    next();
  };
};

/**
 * Check if user owns the resource or has elevated role
 * @param {string} resourceUserIdField - Field name containing the resource owner's ID
 * @returns {Function} - Express middleware function
 */
const checkOwnershipOrRole = (resourceUserIdField = 'authorId') => {
  return async (req, res, next) => {
    // Ensure user is authenticated
    if (!req.user) {
      return res.status(401).json({
        error: 'Authentication Error',
        message: 'User not authenticated'
      });
    }

    // Admin and Editor have access to all resources
    if (req.user.role === 'Admin' || req.user.role === 'Editor') {
      return next();
    }

    // For Authors, check ownership
    // This will be used in controllers where the resource is fetched
    req.checkOwnership = true;
    req.resourceUserIdField = resourceUserIdField;
    next();
  };
};

module.exports = {
  checkRole,
  checkOwnershipOrRole
};
