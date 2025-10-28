/**
 * Cart Service
 * Handles all cart-related API calls
 */

import axios from '../lib/axios';

/**
 * Get user cart
 * @returns {Promise} API response
 */
export const getCart = async () => {
  return await axios.get('/cart');
};

/**
 * Add item to cart
 * @param {Object} itemData - Item data (productId, quantity)
 * @returns {Promise} API response
 */
export const addToCart = async (itemData) => {
  return await axios.post('/cart', itemData);
};

/**
 * Update cart item quantity
 * @param {string} productId - Product ID
 * @param {number} quantity - New quantity
 * @returns {Promise} API response
 */
export const updateCartItem = async (productId, quantity) => {
  return await axios.put(`/cart/${productId}`, { quantity });
};

/**
 * Remove item from cart
 * @param {string} productId - Product ID
 * @returns {Promise} API response
 */
export const removeFromCart = async (productId) => {
  return await axios.delete(`/cart/${productId}`);
};

/**
 * Clear entire cart
 * @returns {Promise} API response
 */
export const clearCart = async () => {
  return await axios.delete('/cart');
};

/**
 * Sync local cart with server
 * @param {Array} cartItems - Local cart items
 * @returns {Promise} API response
 */
export const syncCart = async (cartItems) => {
  return await axios.post('/cart/sync', { items: cartItems });
};
