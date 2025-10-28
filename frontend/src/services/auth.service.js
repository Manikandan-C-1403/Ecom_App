/**
 * Authentication Service
 * Handles all authentication-related API calls
 */

import axios from '../lib/axios';

/**
 * Register a new user
 * @param {Object} userData - User registration data
 * @returns {Promise} API response
 */
export const register = async (userData) => {
  return await axios.post('/auth/register', userData);
};

/**
 * Login user
 * @param {Object} credentials - Login credentials
 * @returns {Promise} API response
 */
export const login = async (credentials) => {
  return await axios.post('/auth/login', credentials);
};

/**
 * Logout user
 * @returns {Promise} API response
 */
export const logout = async () => {
  return await axios.post('/auth/logout');
};

/**
 * Get current user profile
 * @returns {Promise} API response
 */
export const getMe = async () => {
  return await axios.get('/auth/me');
};

/**
 * Forgot password - Request reset email
 * @param {string} email - User email
 * @returns {Promise} API response
 */
export const forgotPassword = async (email) => {
  return await axios.post('/auth/forgot-password', { email });
};

/**
 * Reset password with token
 * @param {string} token - Reset token
 * @param {string} password - New password
 * @returns {Promise} API response
 */
export const resetPassword = async (token, password) => {
  return await axios.put(`/auth/reset-password/${token}`, { password });
};

/**
 * Verify email with token
 * @param {string} token - Verification token
 * @returns {Promise} API response
 */
export const verifyEmail = async (token) => {
  return await axios.get(`/auth/verify-email/${token}`);
};

/**
 * Update user password
 * @param {Object} passwords - Current and new password
 * @returns {Promise} API response
 */
export const updatePassword = async (passwords) => {
  return await axios.put('/auth/update-password', passwords);
};
