/**
 * Services Index
 * Central export for all API services
 */

import * as authService from './auth.service';
import * as productService from './product.service';
import * as orderService from './order.service';
import * as userService from './user.service';
import * as cartService from './cart.service';
import * as categoryService from './category.service';

// Named exports for individual services
export {
  authService,
  productService,
  orderService,
  userService,
  cartService,
  categoryService,
};

// Default export with all services
export default {
  auth: authService,
  product: productService,
  order: orderService,
  user: userService,
  cart: cartService,
  category: categoryService,
};
