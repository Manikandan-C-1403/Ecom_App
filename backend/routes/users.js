const express = require('express');
const router = express.Router();

const {
  updateProfile,
  addAddress,
  updateAddress,
  deleteAddress,
  setDefaultAddress,
  addToWishlist,
  removeFromWishlist,
  getWishlist,
  getAllUsers,
  getUser,
  updateUser,
  deleteUser
} = require('../controllers/users');

const { protect, authorize } = require('../middleware/auth');
const {
  validateAddress,
  validateObjectId,
  validatePagination
} = require('../middleware/validation');

// Protected routes (authenticated users)
router.put('/profile', protect, updateProfile);
router.post('/addresses', protect, validateAddress, addAddress);
router.put('/addresses/:addressId', protect, validateObjectId('addressId'), validateAddress, updateAddress);
router.delete('/addresses/:addressId', protect, validateObjectId('addressId'), deleteAddress);
router.put('/addresses/:addressId/default', protect, validateObjectId('addressId'), setDefaultAddress);

// Wishlist routes
router.get('/wishlist', protect, getWishlist);
router.post('/wishlist/:productId', protect, validateObjectId('productId'), addToWishlist);
router.delete('/wishlist/:productId', protect, validateObjectId('productId'), removeFromWishlist);

// Admin only routes
router.get('/', protect, authorize('admin'), validatePagination, getAllUsers);
router.get('/:id', protect, authorize('admin'), validateObjectId(), getUser);
router.put('/:id', protect, authorize('admin'), validateObjectId(), updateUser);
router.delete('/:id', protect, authorize('admin'), validateObjectId(), deleteUser);

module.exports = router;
