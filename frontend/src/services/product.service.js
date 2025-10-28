/**
 * Product Service
 * Handles all product-related API calls
 */

import axios from '../lib/axios';
import { buildQueryString } from '../lib/utils';

/**
 * Get all products with filters
 * @param {Object} params - Query parameters
 * @returns {Promise} API response
 */
export const getProducts = async (params = {}) => {
  const queryString = buildQueryString(params);
  return await axios.get(`/products${queryString ? `?${queryString}` : ''}`);
};

/**
 * Get single product by ID
 * @param {string} id - Product ID
 * @returns {Promise} API response
 */
export const getProductById = async (id) => {
  return await axios.get(`/products/${id}`);
};

/**
 * Create new product (Admin only)
 * @param {Object} productData - Product data
 * @returns {Promise} API response
 */
export const createProduct = async (productData) => {
  return await axios.post('/products', productData);
};

/**
 * Update product (Admin only)
 * @param {string} id - Product ID
 * @param {Object} productData - Updated product data
 * @returns {Promise} API response
 */
export const updateProduct = async (id, productData) => {
  return await axios.put(`/products/${id}`, productData);
};

/**
 * Delete product (Admin only)
 * @param {string} id - Product ID
 * @returns {Promise} API response
 */
export const deleteProduct = async (id) => {
  return await axios.delete(`/products/${id}`);
};

/**
 * Add product review
 * @param {string} productId - Product ID
 * @param {Object} reviewData - Review data
 * @returns {Promise} API response
 */
export const addReview = async (productId, reviewData) => {
  return await axios.post(`/products/${productId}/reviews`, reviewData);
};

/**
 * Get product reviews
 * @param {string} productId - Product ID
 * @returns {Promise} API response
 */
export const getReviews = async (productId) => {
  return await axios.get(`/products/${productId}/reviews`);
};

/**
 * Search products
 * @param {string} query - Search query
 * @param {Object} filters - Additional filters
 * @returns {Promise} API response
 */
export const searchProducts = async (query, filters = {}) => {
  const params = { search: query, ...filters };
  const queryString = buildQueryString(params);
  return await axios.get(`/products?${queryString}`);
};

/**
 * Get featured products
 * @returns {Promise} API response
 */
export const getFeaturedProducts = async () => {
  return await axios.get('/products?featured=true&limit=8');
};

/**
 * Get products by category
 * @param {string} category - Category name
 * @param {Object} params - Additional parameters
 * @returns {Promise} API response
 */
export const getProductsByCategory = async (category, params = {}) => {
  const queryString = buildQueryString({ category, ...params });
  return await axios.get(`/products?${queryString}`);
};
