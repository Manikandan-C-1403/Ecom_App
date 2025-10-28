/**
 * Response Helper Functions
 * Standardized response formatting for consistent API responses
 */

const { HTTP_STATUS } = require('../config/constants');

/**
 * Send success response
 * @param {Object} res - Express response object
 * @param {number} statusCode - HTTP status code
 * @param {string} message - Success message
 * @param {Object} data - Response data
 * @param {Object} meta - Additional metadata (pagination, etc.)
 */
const sendSuccess = (res, statusCode = HTTP_STATUS.OK, message = 'Success', data = null, meta = null) => {
  const response = {
    success: true,
    message,
    ...(data && { data }),
    ...(meta && { meta })
  };

  return res.status(statusCode).json(response);
};

/**
 * Send error response
 * @param {Object} res - Express response object
 * @param {number} statusCode - HTTP status code
 * @param {string} message - Error message
 * @param {Array} errors - Validation errors array
 */
const sendError = (res, statusCode = HTTP_STATUS.INTERNAL_SERVER_ERROR, message = 'Error', errors = null) => {
  const response = {
    success: false,
    message,
    ...(errors && { errors })
  };

  return res.status(statusCode).json(response);
};

/**
 * Send paginated response
 * @param {Object} res - Express response object
 * @param {Array} data - Array of items
 * @param {number} page - Current page number
 * @param {number} limit - Items per page
 * @param {number} total - Total number of items
 * @param {string} message - Success message
 */
const sendPaginatedResponse = (res, data, page, limit, total, message = 'Data retrieved successfully') => {
  const totalPages = Math.ceil(total / limit);
  const hasNextPage = page < totalPages;
  const hasPrevPage = page > 1;

  return res.status(HTTP_STATUS.OK).json({
    success: true,
    message,
    data,
    meta: {
      pagination: {
        currentPage: page,
        totalPages,
        totalItems: total,
        itemsPerPage: limit,
        hasNextPage,
        hasPrevPage
      }
    }
  });
};

/**
 * Send validation error response
 * @param {Object} res - Express response object
 * @param {Array} errors - Array of validation errors
 */
const sendValidationError = (res, errors) => {
  return sendError(res, HTTP_STATUS.UNPROCESSABLE_ENTITY, 'Validation failed', errors);
};

/**
 * Send not found response
 * @param {Object} res - Express response object
 * @param {string} resource - Name of the resource not found
 */
const sendNotFound = (res, resource = 'Resource') => {
  return sendError(res, HTTP_STATUS.NOT_FOUND, `${resource} not found`);
};

/**
 * Send unauthorized response
 * @param {Object} res - Express response object
 * @param {string} message - Custom error message
 */
const sendUnauthorized = (res, message = 'Not authorized to access this resource') => {
  return sendError(res, HTTP_STATUS.UNAUTHORIZED, message);
};

/**
 * Send forbidden response
 * @param {Object} res - Express response object
 * @param {string} message - Custom error message
 */
const sendForbidden = (res, message = 'You do not have permission to perform this action') => {
  return sendError(res, HTTP_STATUS.FORBIDDEN, message);
};

module.exports = {
  sendSuccess,
  sendError,
  sendPaginatedResponse,
  sendValidationError,
  sendNotFound,
  sendUnauthorized,
  sendForbidden
};
