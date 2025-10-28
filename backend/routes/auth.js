const express = require('express');
const router = express.Router();

const {
  register,
  login,
  logout,
  getMe,
  forgotPassword,
  resetPassword,
  updatePassword,
  verifyEmail,
  resendVerificationEmail
} = require('../controllers/auth');

const { protect, sensitiveOperationLimit } = require('../middleware/auth');
const {
  validateUserRegistration,
  validateUserLogin,
  validatePasswordReset,
  validateNewPassword
} = require('../middleware/validation');

// Public routes
router.post('/register', validateUserRegistration, register);
router.post('/login', validateUserLogin, login);
router.post('/logout', logout);
router.post('/forgot-password', validatePasswordReset, sensitiveOperationLimit(), forgotPassword);
router.put('/reset-password/:resettoken', validateNewPassword, resetPassword);
router.get('/verify-email/:token', verifyEmail);
router.post('/resend-verification', sensitiveOperationLimit(), resendVerificationEmail);

// Protected routes
router.get('/me', protect, getMe);
router.put('/update-password', protect, validateNewPassword, sensitiveOperationLimit(), updatePassword);

module.exports = router;
