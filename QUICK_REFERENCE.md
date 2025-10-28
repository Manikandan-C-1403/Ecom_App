# 📖 Quick Reference Guide

A quick reference for common tasks and patterns in this codebase.

---

## 🚀 Getting Started

### Start Development Servers
```bash
# Backend
cd backend
npm run dev

# Frontend (new terminal)
cd frontend
npm run dev
```

---

## 🔧 Backend Quick Reference

### Import Patterns

```javascript
// Config and constants
const { HTTP_STATUS, ERROR_MESSAGES, ORDER_STATUS } = require('./config/constants');
const { connectDB } = require('./config/database');

// Helpers
const { asyncHandler, sendSuccess, sendError, logger } = require('./helpers');

// Models
const User = require('./models/User');
const Product = require('./models/Product');
```

### Controller Template

```javascript
const { asyncHandler, sendSuccess, sendError } = require('../helpers');
const { HTTP_STATUS, ERROR_MESSAGES } = require('../config/constants');
const Model = require('../models/Model');

/**
 * @desc    Description of what this does
 * @route   HTTP_METHOD /api/route
 * @access  Public/Private/Admin
 */
exports.controllerName = asyncHandler(async (req, res) => {
  const data = await Model.find();
  sendSuccess(res, HTTP_STATUS.OK, 'Success message', data);
});
```

### Common Response Patterns

```javascript
// Success response
sendSuccess(res, HTTP_STATUS.OK, 'Success', data);

// Created response
sendSuccess(res, HTTP_STATUS.CREATED, 'Created successfully', newItem);

// Error response
sendError(res, HTTP_STATUS.BAD_REQUEST, 'Error message');

// Not found
sendNotFound(res, 'Resource');

// Unauthorized
sendUnauthorized(res, 'Custom message');

// Paginated response
sendPaginatedResponse(res, items, page, limit, total, 'Success message');
```

### Validation

```javascript
const { isValidEmail, isValidObjectId, validatePagination } = require('../helpers');

// Email validation
if (!isValidEmail(email)) {
  return sendError(res, HTTP_STATUS.BAD_REQUEST, 'Invalid email');
}

// ObjectId validation
if (!isValidObjectId(userId)) {
  return sendError(res, HTTP_STATUS.BAD_REQUEST, 'Invalid ID');
}

// Pagination
const { page, limit } = validatePagination(req.query.page, req.query.limit);
```

### Logging

```javascript
const { logger } = require('../helpers');

logger.info('Info message', { userId: user.id });
logger.warn('Warning message');
logger.error('Error message', error);
logger.debug('Debug message', { data });
```

---

## ⚛️ Frontend Quick Reference

### Import Patterns

```javascript
// Config
import { ROUTES, API_CONFIG, ORDER_STATUS_COLORS } from '../config/constants';

// Services
import { authService, productService, orderService } from '../services';

// Utils
import { formatPrice, formatDate, cn } from '../lib/utils';
import axios from '../lib/axios';

// Context
import { useAuth } from '../context/AuthContext';
import { useCart } from '../context/CartContext';
```

### Component Template

```javascript
import React, { useState, useEffect } from 'react';
import { productService } from '../services';
import { formatPrice } from '../lib/utils';
import { toast } from 'sonner';

const ComponentName = () => {
  const [data, setData] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  
  useEffect(() => {
    fetchData();
  }, []);
  
  const fetchData = async () => {
    try {
      setLoading(true);
      const response = await productService.getProducts();
      setData(response.data.data);
    } catch (err) {
      setError(err.response?.data?.message || 'Error occurred');
      toast.error(err.response?.data?.message);
    } finally {
      setLoading(false);
    }
  };
  
  if (loading) return <div>Loading...</div>;
  if (error) return <div>Error: {error}</div>;
  
  return <div>{/* Your component JSX */}</div>;
};

export default ComponentName;
```

### Service Calls

```javascript
// Auth
await authService.login({ email, password });
await authService.register(userData);
await authService.logout();

// Products
await productService.getProducts({ page: 1, limit: 12 });
await productService.getProductById(id);
await productService.createProduct(productData); // Admin
await productService.searchProducts(query, filters);

// Orders
await orderService.createOrder(orderData);
await orderService.getMyOrders();
await orderService.getOrderById(id);
await orderService.cancelOrder(id);

// Cart
await cartService.getCart();
await cartService.addToCart({ productId, quantity });
await cartService.updateCartItem(productId, quantity);
await cartService.removeFromCart(productId);

// User
await userService.updateProfile(userData);
await userService.addAddress(addressData);
await userService.addToWishlist(productId);
```

### Common Utils

```javascript
import { 
  formatPrice,
  formatDate,
  truncateText,
  calculateDiscount,
  cn
} from '../lib/utils';

// Format price
formatPrice(99.99) // "$99.99"

// Format date
formatDate(new Date()) // "December 1, 2023"
formatDate(new Date(), true) // "December 1, 2023, 10:30 AM"

// Truncate text
truncateText('Long text...', 50) // "Long text... (truncated)"

// Calculate discount
calculateDiscount(100, 80) // 20 (percent)

// Combine classes
cn('base-class', condition && 'conditional-class')
```

### Using Constants

```javascript
import { 
  ROUTES, 
  ORDER_STATUS_COLORS,
  TOAST_MESSAGES,
  VALIDATION 
} from '../config/constants';

// Routes
<Link to={ROUTES.PRODUCTS}>Products</Link>
navigate(ROUTES.CHECKOUT);

// Status colors
<span className={ORDER_STATUS_COLORS[order.status]}>
  {order.status}
</span>

// Toast messages
toast.success(TOAST_MESSAGES.LOGIN_SUCCESS);

// Validation
if (password.length < VALIDATION.PASSWORD_MIN_LENGTH) {
  // Show error
}
```

---

## 🎨 Styling Quick Reference

### Tailwind Classes

```jsx
// Buttons
<button className="bg-black text-white px-4 py-2 rounded hover:bg-gray-800">
  Primary Button
</button>

<button className="border border-black text-black px-4 py-2 rounded hover:bg-gray-100">
  Secondary Button
</button>

// Cards
<div className="bg-white border border-gray-200 rounded-lg p-4 shadow-sm">
  Card Content
</div>

// Forms
<input 
  className="w-full px-3 py-2 border border-gray-300 rounded focus:outline-none focus:ring-2 focus:ring-black"
  type="text"
/>

// Grid layouts
<div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
  {/* Items */}
</div>
```

### Using cn() Utility

```jsx
import { cn } from '../lib/utils';

<button className={cn(
  'px-4 py-2 rounded',
  isPrimary && 'bg-black text-white',
  isSecondary && 'border border-black',
  isDisabled && 'opacity-50 cursor-not-allowed'
)}>
  Button
</button>
```

---

## 🔐 Authentication Quick Reference

### Protected Routes

```jsx
import ProtectedRoute from '../components/auth/ProtectedRoute';
import AdminRoute from '../components/auth/AdminRoute';

// User only
<Route path="/profile" element={
  <ProtectedRoute>
    <Profile />
  </ProtectedRoute>
} />

// Admin only
<Route path="/admin" element={
  <AdminRoute>
    <AdminDashboard />
  </AdminRoute>
} />
```

### Using Auth Context

```jsx
import { useAuth } from '../context/AuthContext';

const Component = () => {
  const { user, isAuthenticated, login, logout } = useAuth();
  
  if (!isAuthenticated) {
    return <div>Please login</div>;
  }
  
  return <div>Welcome, {user.name}</div>;
};
```

---

## 📊 Data Fetching Patterns

### With useState and useEffect

```jsx
const [data, setData] = useState([]);
const [loading, setLoading] = useState(true);
const [error, setError] = useState(null);

useEffect(() => {
  const fetchData = async () => {
    try {
      const response = await productService.getProducts();
      setData(response.data.data);
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };
  
  fetchData();
}, []);
```

### With Custom Hook (Recommended)

```jsx
// hooks/useFetch.js
export const useFetch = (fetchFn) => {
  const [data, setData] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  
  useEffect(() => {
    fetchFn()
      .then(res => setData(res.data))
      .catch(err => setError(err))
      .finally(() => setLoading(false));
  }, []);
  
  return { data, loading, error };
};

// Usage
const { data, loading, error } = useFetch(productService.getProducts);
```

---

## 🐛 Debugging Tips

### Backend

```javascript
// Use logger
logger.debug('Debug info', { user, product });
logger.error('Error occurred', error);

// Check environment
console.log('NODE_ENV:', process.env.NODE_ENV);

// Test database connection
// http://localhost:5000/api/health
```

### Frontend

```javascript
// Console log with labels
console.log('User:', user);
console.table(products); // For arrays

// React DevTools
// Check component state and props

// Network tab
// Check API calls and responses
```

---

## 📁 File Locations

### Backend
- **Config**: `backend/config/`
- **Controllers**: `backend/controllers/`
- **Models**: `backend/models/`
- **Routes**: `backend/routes/`
- **Middleware**: `backend/middleware/`
- **Helpers**: `backend/helpers/`

### Frontend
- **Components**: `frontend/src/components/`
- **Pages**: `frontend/src/pages/`
- **Services**: `frontend/src/services/`
- **Context**: `frontend/src/context/`
- **Config**: `frontend/src/config/`
- **Utils**: `frontend/src/lib/`

---

## 🔍 Common Tasks

### Add New API Endpoint

1. Create controller in `backend/controllers/`
2. Add route in `backend/routes/`
3. Use in `backend/server.js`
4. Create service method in `frontend/src/services/`
5. Use in component

### Add New Page

1. Create component in `frontend/src/pages/`
2. Add route in `frontend/src/App.jsx`
3. Add route constant in `frontend/src/config/constants.js`

### Add New Model

1. Create schema in `backend/models/`
2. Add validation and methods
3. Export model

---

## 💡 Best Practices

1. ✅ **Use constants** instead of hardcoded values
2. ✅ **Use helpers** for common operations
3. ✅ **Use service layer** for API calls
4. ✅ **Handle errors** properly
5. ✅ **Add loading states** to components
6. ✅ **Validate inputs** on both frontend and backend
7. ✅ **Write descriptive** variable and function names
8. ✅ **Comment complex** logic

---

## 📚 Documentation

- `README.md` - Project overview and setup
- `CODE_STRUCTURE.md` - Architecture and organization
- `DEVELOPER_GUIDE.md` - Coding standards and best practices
- `REFACTORING_SUMMARY.md` - Summary of refactoring changes
- `QUICK_REFERENCE.md` - This file

---

**Need more details? Check the comprehensive documentation files!** 📖
