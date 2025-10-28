const express = require('express');
const router = express.Router();

const {
  getProducts,
  getProduct,
  createProduct,
  updateProduct,
  deleteProduct,
  createProductReview,
  getProductReviews,
  deleteReview,
  getTopProducts,
  getFeaturedProducts
} = require('../controllers/products');

const { protect, authorize } = require('../middleware/auth');
const {
  validateProduct,
  validateReview,
  validateObjectId,
  validatePagination,
  validateProductQuery
} = require('../middleware/validation');

// Public routes
router.get('/', validatePagination, validateProductQuery, getProducts);
router.get('/top', getTopProducts);
router.get('/featured', getFeaturedProducts);
router.get('/:id', validateObjectId(), getProduct);
router.get('/:id/reviews', validateObjectId(), getProductReviews);

// Protected routes (authenticated users)
router.post('/:id/reviews', protect, validateObjectId(), validateReview, createProductReview);

// Admin only routes
router.post('/', protect, authorize('admin'), validateProduct, createProduct);
router.put('/:id', protect, authorize('admin'), validateObjectId(), validateProduct, updateProduct);
router.delete('/:id', protect, authorize('admin'), validateObjectId(), deleteProduct);
router.delete('/:id/reviews/:reviewId', protect, authorize('admin'), deleteReview);

module.exports = router;
