const express = require('express');
const router = express.Router();

const {
  createOrder,
  getMyOrders,
  getOrder,
  getAllOrders,
  updateOrderStatus,
  deleteOrder,
  getOrderStats
} = require('../controllers/orders');

const { protect, authorize, checkOwnership } = require('../middleware/auth');
const {
  validateOrder,
  validateObjectId,
  validatePagination
} = require('../middleware/validation');

const Order = require('../models/Order');

// Protected routes (authenticated users)
router.post('/', protect, createOrder);
router.get('/my-orders', protect, validatePagination, getMyOrders);
router.get('/:id', protect, validateObjectId(), checkOwnership(Order), getOrder);

// Admin only routes
router.get('/', protect, authorize('admin'), validatePagination, getAllOrders);
router.put('/:id/status', protect, authorize('admin'), validateObjectId(), updateOrderStatus);
router.delete('/:id', protect, authorize('admin'), validateObjectId(), deleteOrder);
router.get('/stats/overview', protect, authorize('admin'), getOrderStats);

module.exports = router;
