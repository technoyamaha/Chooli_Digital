/**
 * Input validation helper functions
 */

/**
 * Validate email format
 * @param {string} email - The email to validate
 * @returns {boolean} - True if valid, false otherwise
 */
const isValidEmail = (email) => {
  if (!email || typeof email !== 'string') {
    return false;
  }
  
  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  return emailRegex.test(email);
};

/**
 * Validate password meets minimum requirements
 * @param {string} password - The password to validate
 * @returns {boolean} - True if valid, false otherwise
 */
const isValidPassword = (password) => {
  if (!password || typeof password !== 'string') {
    return false;
  }
  
  return password.length >= 8;
};

/**
 * Validate required field is not empty
 * @param {any} value - The value to validate
 * @returns {boolean} - True if valid, false otherwise
 */
const isRequired = (value) => {
  if (value === null || value === undefined) {
    return false;
  }
  
  if (typeof value === 'string') {
    return value.trim().length > 0;
  }
  
  return true;
};

/**
 * Validate string length
 * @param {string} value - The string to validate
 * @param {number} maxLength - Maximum allowed length
 * @returns {boolean} - True if valid, false otherwise
 */
const isValidLength = (value, maxLength) => {
  if (!value || typeof value !== 'string') {
    return false;
  }
  
  return value.length <= maxLength;
};

/**
 * Validate role is one of the allowed values
 * @param {string} role - The role to validate
 * @returns {boolean} - True if valid, false otherwise
 */
const isValidRole = (role) => {
  const allowedRoles = ['Admin', 'Editor', 'Author', 'User'];
  return allowedRoles.includes(role);
};

/**
 * Validate status is one of the allowed values
 * @param {string} status - The status to validate
 * @param {string[]} allowedStatuses - Array of allowed status values
 * @returns {boolean} - True if valid, false otherwise
 */
const isValidStatus = (status, allowedStatuses) => {
  return allowedStatuses.includes(status);
};

/**
 * Validate slug format (lowercase letters, numbers, and hyphens only)
 * @param {string} slug - The slug to validate
 * @returns {boolean} - True if valid, false otherwise
 */
const isValidSlug = (slug) => {
  if (!slug || typeof slug !== 'string') {
    return false;
  }
  
  const slugRegex = /^[a-z0-9]+(?:-[a-z0-9]+)*$/;
  return slugRegex.test(slug);
};

module.exports = {
  isValidEmail,
  isValidPassword,
  isRequired,
  isValidLength,
  isValidRole,
  isValidStatus,
  isValidSlug
};
