/**
 * Database Configuration
 * Handles MongoDB connection with retry logic and connection pooling
 */

const mongoose = require('mongoose');

/**
 * Database connection options for optimal performance
 */
const DB_OPTIONS = {
  maxPoolSize: 10,              // Maintain up to 10 socket connections
  serverSelectionTimeoutMS: 5000, // Keep trying to send operations for 5 seconds
  socketTimeoutMS: 45000,        // Close sockets after 45 seconds of inactivity
  bufferCommands: false,         // Disable mongoose buffering
};

/**
 * Maximum number of retry attempts for database connection
 */
const MAX_RETRIES = 5;

/**
 * Delay between retry attempts (in milliseconds)
 */
const RETRY_DELAY = 5000;

/**
 * Connect to MongoDB database with retry logic
 * @returns {Promise<void>}
 */
const connectDB = async () => {
  let retries = MAX_RETRIES;
  
  while (retries > 0) {
    try {
      const conn = await mongoose.connect(process.env.MONGODB_URI, DB_OPTIONS);
      
      console.log(`✅ MongoDB Connected: ${conn.connection.host}`);
      console.log(`📊 Database: ${conn.connection.name}`);
      
      // Setup connection event listeners
      setupConnectionListeners();
      
      return;
    } catch (error) {
      console.error(
        `❌ Database connection attempt failed (${MAX_RETRIES - retries + 1}/${MAX_RETRIES}):`,
        error.message
      );
      
      retries--;
      
      if (retries > 0) {
        console.log(`⏳ Retrying in ${RETRY_DELAY / 1000} seconds... (${retries} attempts left)`);
        await new Promise(resolve => setTimeout(resolve, RETRY_DELAY));
      }
    }
  }
  
  console.error(`❌ Failed to connect to database after ${MAX_RETRIES} attempts`);
  process.exit(1);
};

/**
 * Setup MongoDB connection event listeners for monitoring
 */
const setupConnectionListeners = () => {
  mongoose.connection.on('error', (err) => {
    console.error('MongoDB connection error:', err);
  });

  mongoose.connection.on('disconnected', () => {
    console.warn('⚠️  MongoDB disconnected. Attempting to reconnect...');
  });

  mongoose.connection.on('reconnected', () => {
    console.log('✅ MongoDB reconnected successfully');
  });
};

/**
 * Gracefully close database connection
 * @returns {Promise<void>}
 */
const disconnectDB = async () => {
  try {
    await mongoose.connection.close(false);
    console.log('MongoDB connection closed gracefully');
  } catch (error) {
    console.error('Error closing MongoDB connection:', error);
    throw error;
  }
};

module.exports = {
  connectDB,
  disconnectDB,
  DB_OPTIONS
};
