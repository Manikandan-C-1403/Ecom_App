/**
 * Validation Helpers
 * Common validation functions used across the application
 */

const { VALIDATION } = require('../config/constants');

/**
 * Validate email format
 * @param {string} email - Email to validate
 * @returns {boolean} True if valid email format
 */
const isValidEmail = (email) => {
  return VALIDATION.EMAIL_REGEX.test(email);
};

/**
 * Validate phone number format
 * @param {string} phone - Phone number to validate
 * @returns {boolean} True if valid phone format
 */
const isValidPhone = (phone) => {
  return VALIDATION.PHONE_REGEX.test(phone);
};

/**
 * Validate password strength
 * @param {string} password - Password to validate
 * @returns {Object} Validation result with isValid and errors
 */
const validatePassword = (password) => {
  const errors = [];
  
  if (!password) {
    errors.push('Password is required');
    return { isValid: false, errors };
  }
  
  if (password.length < VALIDATION.PASSWORD_MIN_LENGTH) {
    errors.push(`Password must be at least ${VALIDATION.PASSWORD_MIN_LENGTH} characters long`);
  }
  
  // Check for at least one uppercase letter
  if (!/[A-Z]/.test(password)) {
    errors.push('Password must contain at least one uppercase letter');
  }
  
  // Check for at least one lowercase letter
  if (!/[a-z]/.test(password)) {
    errors.push('Password must contain at least one lowercase letter');
  }
  
  // Check for at least one number
  if (!/[0-9]/.test(password)) {
    errors.push('Password must contain at least one number');
  }
  
  return {
    isValid: errors.length === 0,
    errors
  };
};

/**
 * Validate MongoDB ObjectId format
 * @param {string} id - ID to validate
 * @returns {boolean} True if valid ObjectId format
 */
const isValidObjectId = (id) => {
  const objectIdPattern = /^[0-9a-fA-F]{24}$/;
  return objectIdPattern.test(id);
};

/**
 * Sanitize string input (remove HTML tags and trim)
 * @param {string} input - String to sanitize
 * @returns {string} Sanitized string
 */
const sanitizeString = (input) => {
  if (typeof input !== 'string') return input;
  
  return input
    .replace(/<[^>]*>/g, '') // Remove HTML tags
    .trim();
};

/**
 * Validate pagination parameters
 * @param {number} page - Page number
 * @param {number} limit - Items per page
 * @returns {Object} Validated page and limit
 */
const validatePagination = (page, limit) => {
  const { PAGINATION } = require('../config/constants');
  
  let validPage = parseInt(page) || PAGINATION.DEFAULT_PAGE;
  let validLimit = parseInt(limit) || PAGINATION.DEFAULT_LIMIT;
  
  // Ensure positive values
  validPage = Math.max(1, validPage);
  validLimit = Math.max(1, Math.min(validLimit, PAGINATION.MAX_LIMIT));
  
  return { page: validPage, limit: validLimit };
};

/**
 * Validate price value
 * @param {number} price - Price to validate
 * @returns {boolean} True if valid price
 */
const isValidPrice = (price) => {
  return typeof price === 'number' && price >= 0 && !isNaN(price);
};

/**
 * Validate quantity value
 * @param {number} quantity - Quantity to validate
 * @returns {boolean} True if valid quantity
 */
const isValidQuantity = (quantity) => {
  return Number.isInteger(quantity) && quantity > 0;
};

module.exports = {
  isValidEmail,
  isValidPhone,
  validatePassword,
  isValidObjectId,
  sanitizeString,
  validatePagination,
  isValidPrice,
  isValidQuantity
};
