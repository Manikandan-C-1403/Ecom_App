/**
 * User Service
 * Handles all user-related API calls
 */

import axios from '../lib/axios';

/**
 * Get user profile
 * @returns {Promise} API response
 */
export const getProfile = async () => {
  return await axios.get('/users/profile');
};

/**
 * Update user profile
 * @param {Object} userData - Updated user data
 * @returns {Promise} API response
 */
export const updateProfile = async (userData) => {
  return await axios.put('/users/profile', userData);
};

/**
 * Add address to user profile
 * @param {Object} addressData - Address data
 * @returns {Promise} API response
 */
export const addAddress = async (addressData) => {
  return await axios.post('/users/addresses', addressData);
};

/**
 * Update address
 * @param {string} addressId - Address ID
 * @param {Object} addressData - Updated address data
 * @returns {Promise} API response
 */
export const updateAddress = async (addressId, addressData) => {
  return await axios.put(`/users/addresses/${addressId}`, addressData);
};

/**
 * Delete address
 * @param {string} addressId - Address ID
 * @returns {Promise} API response
 */
export const deleteAddress = async (addressId) => {
  return await axios.delete(`/users/addresses/${addressId}`);
};

/**
 * Get user wishlist
 * @returns {Promise} API response
 */
export const getWishlist = async () => {
  return await axios.get('/users/wishlist');
};

/**
 * Add product to wishlist
 * @param {string} productId - Product ID
 * @returns {Promise} API response
 */
export const addToWishlist = async (productId) => {
  return await axios.post('/users/wishlist', { productId });
};

/**
 * Remove product from wishlist
 * @param {string} productId - Product ID
 * @returns {Promise} API response
 */
export const removeFromWishlist = async (productId) => {
  return await axios.delete(`/users/wishlist/${productId}`);
};

/**
 * Get all users (Admin only)
 * @param {Object} params - Query parameters
 * @returns {Promise} API response
 */
export const getAllUsers = async (params = {}) => {
  return await axios.get('/users', { params });
};

/**
 * Get user by ID (Admin only)
 * @param {string} userId - User ID
 * @returns {Promise} API response
 */
export const getUserById = async (userId) => {
  return await axios.get(`/users/${userId}`);
};

/**
 * Update user role (Admin only)
 * @param {string} userId - User ID
 * @param {string} role - New role
 * @returns {Promise} API response
 */
export const updateUserRole = async (userId, role) => {
  return await axios.put(`/users/${userId}/role`, { role });
};

/**
 * Delete user (Admin only)
 * @param {string} userId - User ID
 * @returns {Promise} API response
 */
export const deleteUser = async (userId) => {
  return await axios.delete(`/users/${userId}`);
};
