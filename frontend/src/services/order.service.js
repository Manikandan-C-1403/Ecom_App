/**
 * Order Service
 * Handles all order-related API calls
 */

import axios from '../lib/axios';

/**
 * Create new order
 * @param {Object} orderData - Order data
 * @returns {Promise} API response
 */
export const createOrder = async (orderData) => {
  return await axios.post('/orders', orderData);
};

/**
 * Get all user orders
 * @returns {Promise} API response
 */
export const getMyOrders = async () => {
  return await axios.get('/orders/my-orders');
};

/**
 * Get single order by ID
 * @param {string} id - Order ID
 * @returns {Promise} API response
 */
export const getOrderById = async (id) => {
  return await axios.get(`/orders/${id}`);
};

/**
 * Update order status (Admin only)
 * @param {string} id - Order ID
 * @param {string} status - New order status
 * @returns {Promise} API response
 */
export const updateOrderStatus = async (id, status) => {
  return await axios.put(`/orders/${id}/status`, { status });
};

/**
 * Cancel order
 * @param {string} id - Order ID
 * @returns {Promise} API response
 */
export const cancelOrder = async (id) => {
  return await axios.put(`/orders/${id}/cancel`);
};

/**
 * Get all orders (Admin only)
 * @param {Object} params - Query parameters
 * @returns {Promise} API response
 */
export const getAllOrders = async (params = {}) => {
  return await axios.get('/orders', { params });
};

/**
 * Process payment
 * @param {string} orderId - Order ID
 * @param {Object} paymentData - Payment data
 * @returns {Promise} API response
 */
export const processPayment = async (orderId, paymentData) => {
  return await axios.post(`/orders/${orderId}/payment`, paymentData);
};
