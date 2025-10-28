const express = require('express');
const router = express.Router();

const {
  getCategories,
  getCategory,
  createCategory,
  updateCategory,
  deleteCategory,
  getCategoryTree
} = require('../controllers/categories');

const { protect, authorize } = require('../middleware/auth');
const {
  validateCategory,
  validateObjectId,
  validatePagination
} = require('../middleware/validation');

// Public routes
router.get('/', validatePagination, getCategories);
router.get('/tree', getCategoryTree);
router.get('/:id', validateObjectId(), getCategory);

// Admin only routes
router.post('/', protect, authorize('admin'), validateCategory, createCategory);
router.put('/:id', protect, authorize('admin'), validateObjectId(), validateCategory, updateCategory);
router.delete('/:id', protect, authorize('admin'), validateObjectId(), deleteCategory);

module.exports = router;
