/**
 * Async Handler
 * Wrapper function to handle async/await errors in Express routes
 */

/**
 * Wraps async route handlers to catch errors and pass them to error middleware
 * @param {Function} fn - Async function to wrap
 * @returns {Function} Express middleware function
 * 
 * @example
 * router.get('/products', asyncHandler(async (req, res) => {
 *   const products = await Product.find();
 *   res.json(products);
 * }));
 */
const asyncHandler = (fn) => (req, res, next) => {
  Promise.resolve(fn(req, res, next)).catch(next);
};

module.exports = asyncHandler;
