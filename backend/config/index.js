/**
 * Configuration Index
 * Central export for all configuration modules
 */

const { connectDB, disconnectDB, DB_OPTIONS } = require('./database');
const constants = require('./constants');

module.exports = {
  // Database
  connectDB,
  disconnectDB,
  DB_OPTIONS,
  
  // Constants
  ...constants
};
