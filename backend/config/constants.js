/**
 * Application Constants
 * Central location for all constant values used throughout the application
 */

/**
 * HTTP Status Codes
 */
const HTTP_STATUS = {
  OK: 200,
  CREATED: 201,
  NO_CONTENT: 204,
  BAD_REQUEST: 400,
  UNAUTHORIZED: 401,
  FORBIDDEN: 403,
  NOT_FOUND: 404,
  CONFLICT: 409,
  UNPROCESSABLE_ENTITY: 422,
  TOO_MANY_REQUESTS: 429,
  INTERNAL_SERVER_ERROR: 500,
  SERVICE_UNAVAILABLE: 503
};

/**
 * User Roles
 */
const USER_ROLES = {
  USER: 'user',
  ADMIN: 'admin'
};

/**
 * Order Status Values
 */
const ORDER_STATUS = {
  PENDING: 'pending',
  PROCESSING: 'processing',
  SHIPPED: 'shipped',
  DELIVERED: 'delivered',
  CANCELLED: 'cancelled',
  REFUNDED: 'refunded'
};

/**
 * Payment Status Values
 */
const PAYMENT_STATUS = {
  PENDING: 'pending',
  PAID: 'paid',
  FAILED: 'failed',
  REFUNDED: 'refunded'
};

/**
 * Payment Methods
 */
const PAYMENT_METHODS = {
  STRIPE: 'stripe',
  CASH_ON_DELIVERY: 'cash_on_delivery'
};

/**
 * Product Status
 */
const PRODUCT_STATUS = {
  ACTIVE: 'active',
  INACTIVE: 'inactive',
  OUT_OF_STOCK: 'out_of_stock'
};

/**
 * Image Upload Limits
 */
const UPLOAD_LIMITS = {
  MAX_FILE_SIZE: 5 * 1024 * 1024, // 5MB
  MAX_FILES: 5,
  ALLOWED_IMAGE_TYPES: ['image/jpeg', 'image/jpg', 'image/png', 'image/webp'],
  IMAGE_EXTENSIONS: ['.jpg', '.jpeg', '.png', '.webp']
};

/**
 * Pagination Defaults
 */
const PAGINATION = {
  DEFAULT_PAGE: 1,
  DEFAULT_LIMIT: 12,
  MAX_LIMIT: 100
};

/**
 * Token Expiration Times
 */
const TOKEN_EXPIRY = {
  JWT: '7d',                    // 7 days
  COOKIE: 7,                    // 7 days
  EMAIL_VERIFICATION: 24 * 60 * 60 * 1000,  // 24 hours
  PASSWORD_RESET: 10 * 60 * 1000            // 10 minutes
};

/**
 * Rate Limiting Configuration
 */
const RATE_LIMITS = {
  GENERAL: {
    WINDOW_MS: 15 * 60 * 1000,  // 15 minutes
    MAX_REQUESTS: 1000
  },
  AUTH: {
    WINDOW_MS: 15 * 60 * 1000,  // 15 minutes
    MAX_REQUESTS: 5
  }
};

/**
 * Cache Durations (in seconds)
 */
const CACHE_DURATION = {
  SHORT: 5 * 60,      // 5 minutes
  MEDIUM: 15 * 60,    // 15 minutes
  LONG: 60 * 60,      // 1 hour
  VERY_LONG: 24 * 60 * 60  // 24 hours
};

/**
 * Error Messages
 */
const ERROR_MESSAGES = {
  // Authentication
  INVALID_CREDENTIALS: 'Invalid email or password',
  USER_EXISTS: 'User already exists with this email',
  UNAUTHORIZED: 'Not authorized to access this resource',
  FORBIDDEN: 'You do not have permission to perform this action',
  TOKEN_INVALID: 'Invalid or expired token',
  
  // User
  USER_NOT_FOUND: 'User not found',
  EMAIL_NOT_VERIFIED: 'Please verify your email to continue',
  
  // Product
  PRODUCT_NOT_FOUND: 'Product not found',
  INSUFFICIENT_STOCK: 'Insufficient stock available',
  
  // Order
  ORDER_NOT_FOUND: 'Order not found',
  INVALID_ORDER_STATUS: 'Invalid order status',
  
  // Cart
  CART_EMPTY: 'Cart is empty',
  CART_NOT_FOUND: 'Cart not found',
  
  // General
  VALIDATION_ERROR: 'Validation error',
  SERVER_ERROR: 'Internal server error',
  NOT_FOUND: 'Resource not found',
  BAD_REQUEST: 'Bad request'
};

/**
 * Success Messages
 */
const SUCCESS_MESSAGES = {
  // Authentication
  LOGIN_SUCCESS: 'Logged in successfully',
  LOGOUT_SUCCESS: 'Logged out successfully',
  REGISTER_SUCCESS: 'Registration successful',
  PASSWORD_RESET_SUCCESS: 'Password reset successful',
  
  // User
  PROFILE_UPDATED: 'Profile updated successfully',
  PASSWORD_CHANGED: 'Password changed successfully',
  EMAIL_VERIFIED: 'Email verified successfully',
  
  // Product
  PRODUCT_CREATED: 'Product created successfully',
  PRODUCT_UPDATED: 'Product updated successfully',
  PRODUCT_DELETED: 'Product deleted successfully',
  
  // Order
  ORDER_CREATED: 'Order placed successfully',
  ORDER_UPDATED: 'Order updated successfully',
  ORDER_CANCELLED: 'Order cancelled successfully',
  
  // Cart
  CART_UPDATED: 'Cart updated successfully',
  ITEM_ADDED: 'Item added to cart',
  ITEM_REMOVED: 'Item removed from cart'
};

/**
 * Validation Rules
 */
const VALIDATION = {
  PASSWORD_MIN_LENGTH: 6,
  NAME_MAX_LENGTH: 50,
  DESCRIPTION_MAX_LENGTH: 2000,
  PHONE_REGEX: /^[0-9]{10,15}$/,
  EMAIL_REGEX: /^\w+([.-]?\w+)*@\w+([.-]?\w+)*(\.\w{2,3})+$/
};

/**
 * Environment Types
 */
const ENVIRONMENTS = {
  DEVELOPMENT: 'development',
  PRODUCTION: 'production',
  TEST: 'test'
};

module.exports = {
  HTTP_STATUS,
  USER_ROLES,
  ORDER_STATUS,
  PAYMENT_STATUS,
  PAYMENT_METHODS,
  PRODUCT_STATUS,
  UPLOAD_LIMITS,
  PAGINATION,
  TOKEN_EXPIRY,
  RATE_LIMITS,
  CACHE_DURATION,
  ERROR_MESSAGES,
  SUCCESS_MESSAGES,
  VALIDATION,
  ENVIRONMENTS
};
