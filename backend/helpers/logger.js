/**
 * Logger Helper
 * Provides consistent logging throughout the application
 */

const { ENVIRONMENTS } = require('../config/constants');

/**
 * Log levels
 */
const LOG_LEVELS = {
  INFO: 'INFO',
  WARN: 'WARN',
  ERROR: 'ERROR',
  DEBUG: 'DEBUG'
};

/**
 * Colors for console output
 */
const COLORS = {
  INFO: '\x1b[36m',    // Cyan
  WARN: '\x1b[33m',    // Yellow
  ERROR: '\x1b[31m',   // Red
  DEBUG: '\x1b[35m',   // Magenta
  RESET: '\x1b[0m'
};

/**
 * Format log message with timestamp and level
 * @param {string} level - Log level
 * @param {string} message - Log message
 * @param {Object} meta - Additional metadata
 * @returns {string} Formatted log message
 */
const formatLog = (level, message, meta = null) => {
  const timestamp = new Date().toISOString();
  const color = COLORS[level] || COLORS.RESET;
  
  let log = `${color}[${timestamp}] [${level}]${COLORS.RESET} ${message}`;
  
  if (meta && process.env.NODE_ENV === ENVIRONMENTS.DEVELOPMENT) {
    log += `\n${JSON.stringify(meta, null, 2)}`;
  }
  
  return log;
};

/**
 * Log info message
 * @param {string} message - Message to log
 * @param {Object} meta - Additional metadata
 */
const info = (message, meta = null) => {
  console.log(formatLog(LOG_LEVELS.INFO, message, meta));
};

/**
 * Log warning message
 * @param {string} message - Message to log
 * @param {Object} meta - Additional metadata
 */
const warn = (message, meta = null) => {
  console.warn(formatLog(LOG_LEVELS.WARN, message, meta));
};

/**
 * Log error message
 * @param {string} message - Message to log
 * @param {Error|Object} error - Error object or metadata
 */
const error = (message, error = null) => {
  console.error(formatLog(LOG_LEVELS.ERROR, message));
  
  if (error) {
    if (error instanceof Error) {
      console.error(error.stack);
    } else {
      console.error(JSON.stringify(error, null, 2));
    }
  }
};

/**
 * Log debug message (only in development)
 * @param {string} message - Message to log
 * @param {Object} meta - Additional metadata
 */
const debug = (message, meta = null) => {
  if (process.env.NODE_ENV === ENVIRONMENTS.DEVELOPMENT) {
    console.log(formatLog(LOG_LEVELS.DEBUG, message, meta));
  }
};

module.exports = {
  info,
  warn,
  error,
  debug,
  LOG_LEVELS
};
