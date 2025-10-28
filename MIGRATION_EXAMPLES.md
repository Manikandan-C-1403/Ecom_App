# 🔄 Migration Examples

Practical examples for migrating existing code to the new refactored structure.

---

## Backend Migration Examples

### Example 1: Simple Controller

#### Before (Old Style)
```javascript
// controllers/products.js
const Product = require('../models/Product');

exports.getProducts = async (req, res, next) => {
  try {
    const products = await Product.find();
    res.status(200).json({
      success: true,
      data: products
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message
    });
  }
};
```

#### After (New Style)
```javascript
// controllers/products.js
const Product = require('../models/Product');
const { asyncHandler, sendSuccess } = require('../helpers');
const { HTTP_STATUS } = require('../config/constants');

/**
 * @desc    Get all products
 * @route   GET /api/products
 * @access  Public
 */
exports.getProducts = asyncHandler(async (req, res) => {
  const products = await Product.find();
  sendSuccess(res, HTTP_STATUS.OK, 'Products retrieved successfully', products);
});
```

---

### Example 2: Controller with Validation

#### Before
```javascript
exports.createProduct = async (req, res, next) => {
  try {
    const { name, price, description } = req.body;
    
    if (!name || !price) {
      return res.status(400).json({
        success: false,
        message: 'Please provide name and price'
      });
    }
    
    if (price < 0) {
      return res.status(400).json({
        success: false,
        message: 'Price cannot be negative'
      });
    }
    
    const product = await Product.create({ name, price, description });
    
    res.status(201).json({
      success: true,
      data: product
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message
    });
  }
};
```

#### After
```javascript
const { asyncHandler, sendSuccess, sendError } = require('../helpers');
const { HTTP_STATUS, ERROR_MESSAGES, SUCCESS_MESSAGES } = require('../config/constants');
const { isValidPrice } = require('../helpers');

/**
 * @desc    Create new product
 * @route   POST /api/products
 * @access  Admin
 */
exports.createProduct = asyncHandler(async (req, res) => {
  const { name, price, description } = req.body;
  
  // Validation
  if (!name || !price) {
    return sendError(res, HTTP_STATUS.BAD_REQUEST, 'Please provide name and price');
  }
  
  if (!isValidPrice(price)) {
    return sendError(res, HTTP_STATUS.BAD_REQUEST, 'Invalid price value');
  }
  
  // Create product
  const product = await Product.create({ name, price, description });
  
  sendSuccess(res, HTTP_STATUS.CREATED, SUCCESS_MESSAGES.PRODUCT_CREATED, product);
});
```

---

### Example 3: Paginated Response

#### Before
```javascript
exports.getProducts = async (req, res) => {
  try {
    const page = parseInt(req.query.page) || 1;
    const limit = parseInt(req.query.limit) || 10;
    
    const products = await Product.find()
      .limit(limit)
      .skip((page - 1) * limit);
      
    const total = await Product.countDocuments();
    
    res.status(200).json({
      success: true,
      data: products,
      pagination: {
        page,
        limit,
        total,
        pages: Math.ceil(total / limit)
      }
    });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};
```

#### After
```javascript
const { asyncHandler, sendPaginatedResponse } = require('../helpers');
const { validatePagination } = require('../helpers');

/**
 * @desc    Get all products with pagination
 * @route   GET /api/products
 * @access  Public
 */
exports.getProducts = asyncHandler(async (req, res) => {
  const { page, limit } = validatePagination(req.query.page, req.query.limit);
  
  const products = await Product.find()
    .limit(limit)
    .skip((page - 1) * limit)
    .lean(); // Better performance
    
  const total = await Product.countDocuments();
  
  sendPaginatedResponse(res, products, page, limit, total, 'Products retrieved successfully');
});
```

---

### Example 4: Error Handling

#### Before
```javascript
exports.getProduct = async (req, res) => {
  try {
    const product = await Product.findById(req.params.id);
    
    if (!product) {
      return res.status(404).json({
        success: false,
        message: 'Product not found'
      });
    }
    
    res.status(200).json({
      success: true,
      data: product
    });
  } catch (error) {
    if (error.kind === 'ObjectId') {
      return res.status(400).json({
        success: false,
        message: 'Invalid product ID'
      });
    }
    res.status(500).json({ success: false, message: error.message });
  }
};
```

#### After
```javascript
const { asyncHandler, sendSuccess, sendNotFound, sendError } = require('../helpers');
const { HTTP_STATUS, ERROR_MESSAGES } = require('../config/constants');
const { isValidObjectId } = require('../helpers');

/**
 * @desc    Get single product
 * @route   GET /api/products/:id
 * @access  Public
 */
exports.getProduct = asyncHandler(async (req, res) => {
  // Validate ID format
  if (!isValidObjectId(req.params.id)) {
    return sendError(res, HTTP_STATUS.BAD_REQUEST, 'Invalid product ID format');
  }
  
  const product = await Product.findById(req.params.id);
  
  if (!product) {
    return sendNotFound(res, 'Product');
  }
  
  sendSuccess(res, HTTP_STATUS.OK, 'Product retrieved successfully', product);
});
```

---

## Frontend Migration Examples

### Example 1: Component with API Call

#### Before
```jsx
import React, { useState, useEffect } from 'react';
import axios from 'axios';

const Products = () => {
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  
  useEffect(() => {
    const fetchProducts = async () => {
      try {
        const response = await axios.get('http://localhost:5000/api/products');
        setProducts(response.data.data);
        setLoading(false);
      } catch (error) {
        console.error(error);
        setLoading(false);
      }
    };
    
    fetchProducts();
  }, []);
  
  if (loading) return <div>Loading...</div>;
  
  return (
    <div>
      {products.map(product => (
        <div key={product._id}>
          <h3>{product.name}</h3>
          <p>${product.price}</p>
        </div>
      ))}
    </div>
  );
};

export default Products;
```

#### After
```jsx
import React, { useState, useEffect } from 'react';
import { productService } from '../services';
import { formatPrice } from '../lib/utils';
import { toast } from 'sonner';

const Products = () => {
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  
  useEffect(() => {
    fetchProducts();
  }, []);
  
  const fetchProducts = async () => {
    try {
      setLoading(true);
      const response = await productService.getProducts();
      setProducts(response.data.data);
    } catch (err) {
      const errorMessage = err.response?.data?.message || 'Failed to fetch products';
      setError(errorMessage);
      toast.error(errorMessage);
    } finally {
      setLoading(false);
    }
  };
  
  if (loading) return <div>Loading...</div>;
  if (error) return <div>Error: {error}</div>;
  
  return (
    <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
      {products.map(product => (
        <div key={product._id} className="border rounded p-4">
          <h3 className="text-lg font-semibold">{product.name}</h3>
          <p className="text-gray-600">{formatPrice(product.price)}</p>
        </div>
      ))}
    </div>
  );
};

export default Products;
```

---

### Example 2: Using Constants

#### Before
```jsx
import { Link } from 'react-router-dom';

const Navigation = () => {
  return (
    <nav>
      <Link to="/">Home</Link>
      <Link to="/products">Products</Link>
      <Link to="/cart">Cart</Link>
      <Link to="/admin">Admin</Link>
    </nav>
  );
};

const OrderStatus = ({ status }) => {
  let color;
  if (status === 'pending') color = 'yellow';
  else if (status === 'processing') color = 'blue';
  else if (status === 'delivered') color = 'green';
  else color = 'gray';
  
  return <span style={{ color }}>{status}</span>;
};
```

#### After
```jsx
import { Link } from 'react-router-dom';
import { ROUTES, ORDER_STATUS_COLORS } from '../config/constants';

const Navigation = () => {
  return (
    <nav>
      <Link to={ROUTES.HOME}>Home</Link>
      <Link to={ROUTES.PRODUCTS}>Products</Link>
      <Link to={ROUTES.CART}>Cart</Link>
      <Link to={ROUTES.ADMIN_DASHBOARD}>Admin</Link>
    </nav>
  );
};

const OrderStatus = ({ status }) => {
  return (
    <span className={ORDER_STATUS_COLORS[status]}>
      {status}
    </span>
  );
};
```

---

### Example 3: Form Handling with Service

#### Before
```jsx
import { useState } from 'react';
import axios from 'axios';

const LoginForm = () => {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  
  const handleSubmit = async (e) => {
    e.preventDefault();
    
    try {
      const response = await axios.post('http://localhost:5000/api/auth/login', {
        email,
        password
      });
      
      localStorage.setItem('token', response.data.token);
      localStorage.setItem('user', JSON.stringify(response.data.user));
      alert('Login successful');
      window.location.href = '/';
    } catch (error) {
      alert(error.response?.data?.message || 'Login failed');
    }
  };
  
  return (
    <form onSubmit={handleSubmit}>
      <input 
        type="email" 
        value={email}
        onChange={(e) => setEmail(e.target.value)}
      />
      <input 
        type="password" 
        value={password}
        onChange={(e) => setPassword(e.target.value)}
      />
      <button type="submit">Login</button>
    </form>
  );
};
```

#### After
```jsx
import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { authService } from '../services';
import { useAuth } from '../context/AuthContext';
import { ROUTES, TOAST_MESSAGES, STORAGE_KEYS } from '../config/constants';
import { toast } from 'sonner';

const LoginForm = () => {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [loading, setLoading] = useState(false);
  
  const navigate = useNavigate();
  const { login } = useAuth();
  
  const handleSubmit = async (e) => {
    e.preventDefault();
    
    try {
      setLoading(true);
      const response = await authService.login({ email, password });
      
      // Update auth context
      login(response.data.user, response.data.token);
      
      toast.success(TOAST_MESSAGES.LOGIN_SUCCESS);
      navigate(ROUTES.HOME);
    } catch (error) {
      const errorMessage = error.response?.data?.message || 'Login failed';
      toast.error(errorMessage);
    } finally {
      setLoading(false);
    }
  };
  
  return (
    <form onSubmit={handleSubmit} className="space-y-4">
      <input 
        type="email" 
        value={email}
        onChange={(e) => setEmail(e.target.value)}
        className="w-full px-3 py-2 border rounded"
        required
      />
      <input 
        type="password" 
        value={password}
        onChange={(e) => setPassword(e.target.value)}
        className="w-full px-3 py-2 border rounded"
        required
      />
      <button 
        type="submit" 
        disabled={loading}
        className="w-full bg-black text-white py-2 rounded disabled:opacity-50"
      >
        {loading ? 'Logging in...' : 'Login'}
      </button>
    </form>
  );
};
```

---

## Quick Migration Checklist

### Backend
- [ ] Replace try-catch with `asyncHandler`
- [ ] Use response helpers (`sendSuccess`, `sendError`, etc.)
- [ ] Import constants from `config/constants`
- [ ] Add JSDoc comments to controllers
- [ ] Use validation helpers
- [ ] Use logger instead of console.log

### Frontend
- [ ] Import services from `services/`
- [ ] Use constants from `config/constants`
- [ ] Import utils from `lib/utils`
- [ ] Use axios from `lib/axios`
- [ ] Add proper error handling
- [ ] Add loading states
- [ ] Use toast for notifications

---

## Tips for Smooth Migration

1. **Migrate gradually**: Start with new code, then refactor existing code
2. **Test thoroughly**: Ensure functionality works after migration
3. **Keep backups**: Use version control effectively
4. **Follow patterns**: Look at examples in the codebase
5. **Ask for help**: Check documentation when unsure

---

**Remember**: The goal is cleaner, more maintainable code! 🎯
