/**
 * Category Service
 * Handles all category-related API calls
 */

import axios from '../lib/axios';

/**
 * Get all categories
 * @returns {Promise} API response
 */
export const getCategories = async () => {
  return await axios.get('/categories');
};

/**
 * Get single category by ID
 * @param {string} id - Category ID
 * @returns {Promise} API response
 */
export const getCategoryById = async (id) => {
  return await axios.get(`/categories/${id}`);
};

/**
 * Create new category (Admin only)
 * @param {Object} categoryData - Category data
 * @returns {Promise} API response
 */
export const createCategory = async (categoryData) => {
  return await axios.post('/categories', categoryData);
};

/**
 * Update category (Admin only)
 * @param {string} id - Category ID
 * @param {Object} categoryData - Updated category data
 * @returns {Promise} API response
 */
export const updateCategory = async (id, categoryData) => {
  return await axios.put(`/categories/${id}`, categoryData);
};

/**
 * Delete category (Admin only)
 * @param {string} id - Category ID
 * @returns {Promise} API response
 */
export const deleteCategory = async (id) => {
  return await axios.delete(`/categories/${id}`);
};
