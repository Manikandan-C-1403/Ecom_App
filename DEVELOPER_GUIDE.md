# Developer Guide

## 🎯 Purpose

This guide provides coding standards, best practices, and conventions for contributing to this project.

---

## 📝 Code Style Guidelines

### JavaScript/JSX Standards

#### 1. Use Modern ES6+ Syntax
```javascript
// ✅ Good
const getProducts = async () => {
  const products = await Product.find();
  return products;
};

// ❌ Avoid
var getProducts = function() {
  return Product.find().then(function(products) {
    return products;
  });
};
```

#### 2. Use Arrow Functions
```javascript
// ✅ Good
const handleClick = () => {
  console.log('Clicked');
};

// ❌ Avoid (unless you need 'this' binding)
function handleClick() {
  console.log('Clicked');
}
```

#### 3. Use Destructuring
```javascript
// ✅ Good
const { name, email, role } = user;

// ❌ Avoid
const name = user.name;
const email = user.email;
const role = user.role;
```

#### 4. Use Template Literals
```javascript
// ✅ Good
const message = `Hello, ${user.name}!`;

// ❌ Avoid
const message = 'Hello, ' + user.name + '!';
```

---

## 🔧 Backend Development

### Controller Structure

```javascript
/**
 * @desc    Get all products
 * @route   GET /api/products
 * @access  Public
 */
exports.getProducts = asyncHandler(async (req, res) => {
  const { page = 1, limit = 12, category, search, sort } = req.query;
  
  // Build query
  const query = {};
  if (category) query.category = category;
  if (search) query.$text = { $search: search };
  
  // Execute query with pagination
  const products = await Product.find(query)
    .sort(sort || '-createdAt')
    .limit(limit * 1)
    .skip((page - 1) * limit);
    
  const total = await Product.countDocuments(query);
  
  // Send response
  sendPaginatedResponse(res, products, page, limit, total, 'Products retrieved successfully');
});
```

### Best Practices

#### 1. Always Use asyncHandler
```javascript
// ✅ Good - Errors are automatically caught
exports.createProduct = asyncHandler(async (req, res) => {
  const product = await Product.create(req.body);
  sendSuccess(res, HTTP_STATUS.CREATED, 'Product created', product);
});

// ❌ Avoid - Manual try-catch
exports.createProduct = async (req, res, next) => {
  try {
    const product = await Product.create(req.body);
    res.json(product);
  } catch (error) {
    next(error);
  }
};
```

#### 2. Use Constants
```javascript
// ✅ Good
const { HTTP_STATUS, ERROR_MESSAGES } = require('../config/constants');

if (!user) {
  return sendError(res, HTTP_STATUS.NOT_FOUND, ERROR_MESSAGES.USER_NOT_FOUND);
}

// ❌ Avoid
if (!user) {
  return res.status(404).json({ message: 'User not found' });
}
```

#### 3. Use Response Helpers
```javascript
// ✅ Good
sendSuccess(res, HTTP_STATUS.OK, 'Success', data);
sendError(res, HTTP_STATUS.BAD_REQUEST, 'Invalid input', errors);
sendPaginatedResponse(res, items, page, limit, total);

// ❌ Avoid
res.status(200).json({ success: true, data });
res.status(400).json({ success: false, message: 'Error' });
```

#### 4. Validation
```javascript
// ✅ Good - Validate early
const { isValidEmail, isValidObjectId } = require('../helpers');

if (!isValidEmail(email)) {
  return sendError(res, HTTP_STATUS.BAD_REQUEST, 'Invalid email format');
}

if (!isValidObjectId(userId)) {
  return sendError(res, HTTP_STATUS.BAD_REQUEST, 'Invalid user ID');
}
```

#### 5. Database Queries
```javascript
// ✅ Good - Efficient queries
const products = await Product.find({ category })
  .select('name price image')  // Select only needed fields
  .populate('category', 'name') // Populate only needed fields
  .lean(); // Convert to plain objects for better performance

// ❌ Avoid - Fetching unnecessary data
const products = await Product.find({ category })
  .populate('category reviews orders');
```

### Model Best Practices

```javascript
// ✅ Good Model Structure
const productSchema = new mongoose.Schema({
  name: {
    type: String,
    required: [true, 'Please provide a product name'],
    trim: true,
    maxlength: [100, 'Name cannot exceed 100 characters']
  },
  price: {
    type: Number,
    required: [true, 'Please provide a price'],
    min: [0, 'Price cannot be negative']
  }
}, {
  timestamps: true, // Auto-create createdAt and updatedAt
  toJSON: { virtuals: true },
  toObject: { virtuals: true }
});

// Indexes for better query performance
productSchema.index({ name: 'text', description: 'text' });
productSchema.index({ category: 1, price: 1 });

// Virtual properties
productSchema.virtual('discountedPrice').get(function() {
  return this.price - (this.price * this.discount / 100);
});

// Instance methods
productSchema.methods.isInStock = function() {
  return this.stock > 0;
};

// Static methods
productSchema.statics.findByCategory = function(category) {
  return this.find({ category, status: 'active' });
};
```

---

## ⚛️ Frontend Development

### Component Structure

```jsx
/**
 * ProductCard Component
 * Displays product information with add to cart functionality
 */
import React from 'react';
import { formatPrice } from '../lib/utils';
import { useCart } from '../context/CartContext';

const ProductCard = ({ product }) => {
  const { addToCart } = useCart();
  
  const handleAddToCart = () => {
    addToCart(product);
  };
  
  return (
    <div className="product-card">
      <img src={product.image} alt={product.name} />
      <h3>{product.name}</h3>
      <p>{formatPrice(product.price)}</p>
      <button onClick={handleAddToCart}>Add to Cart</button>
    </div>
  );
};

export default ProductCard;
```

### Best Practices

#### 1. Use Functional Components with Hooks
```jsx
// ✅ Good
const Products = () => {
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  
  useEffect(() => {
    fetchProducts();
  }, []);
  
  return <div>{/* ... */}</div>;
};

// ❌ Avoid class components unless necessary
```

#### 2. Use Service Layer for API Calls
```jsx
// ✅ Good
import { productService } from '../services';

const fetchProducts = async () => {
  try {
    const response = await productService.getProducts({ page: 1 });
    setProducts(response.data.data);
  } catch (error) {
    console.error(error);
  }
};

// ❌ Avoid - API calls directly in component
const fetchProducts = async () => {
  const response = await axios.get('http://localhost:5000/api/products');
  setProducts(response.data);
};
```

#### 3. Use Constants
```jsx
// ✅ Good
import { ROUTES, ORDER_STATUS_COLORS } from '../config/constants';

<Link to={ROUTES.PRODUCTS}>Products</Link>
<span className={ORDER_STATUS_COLORS[order.status]}>{order.status}</span>

// ❌ Avoid hardcoding
<Link to="/products">Products</Link>
<span className="bg-blue-100">Processing</span>
```

#### 4. Error Handling
```jsx
// ✅ Good
const [error, setError] = useState(null);

try {
  const response = await productService.getProducts();
  setProducts(response.data.data);
} catch (error) {
  setError(error.response?.data?.message || 'Failed to fetch products');
  toast.error(error.response?.data?.message || 'Something went wrong');
}

if (error) {
  return <ErrorMessage message={error} />;
}
```

#### 5. Loading States
```jsx
// ✅ Good
if (loading) {
  return <LoadingSpinner />;
}

if (error) {
  return <ErrorMessage message={error} />;
}

if (!products.length) {
  return <EmptyState message="No products found" />;
}

return <ProductList products={products} />;
```

#### 6. Use Custom Hooks
```jsx
// ✅ Good - Reusable logic
const useFetch = (fetchFn) => {
  const [data, setData] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  
  useEffect(() => {
    const loadData = async () => {
      try {
        const response = await fetchFn();
        setData(response.data);
      } catch (err) {
        setError(err);
      } finally {
        setLoading(false);
      }
    };
    
    loadData();
  }, []);
  
  return { data, loading, error };
};

// Usage
const { data: products, loading, error } = useFetch(productService.getProducts);
```

---

## 🎨 Styling Guidelines

### Tailwind CSS

```jsx
// ✅ Good - Use utility classes
<button className="bg-black text-white px-4 py-2 rounded hover:bg-gray-800">
  Click Me
</button>

// ✅ Better - Use the cn() utility for conditional classes
import { cn } from '../lib/utils';

<button className={cn(
  'px-4 py-2 rounded',
  isPrimary ? 'bg-black text-white' : 'bg-gray-200 text-black',
  isDisabled && 'opacity-50 cursor-not-allowed'
)}>
  Click Me
</button>
```

---

## 🧪 Testing Guidelines

### Unit Tests
```javascript
// Example test structure
describe('formatPrice', () => {
  it('should format price correctly', () => {
    expect(formatPrice(99.99)).toBe('$99.99');
  });
  
  it('should handle zero price', () => {
    expect(formatPrice(0)).toBe('$0.00');
  });
});
```

---

## 🔐 Security Best Practices

### Backend
1. **Never expose sensitive data**
   ```javascript
   // ✅ Good - Exclude password
   user.password = undefined;
   res.json({ user });
   
   // OR use select
   const user = await User.findById(id).select('-password');
   ```

2. **Validate all inputs**
   ```javascript
   const { isValidEmail, sanitizeString } = require('../helpers');
   
   if (!isValidEmail(email)) {
     return sendError(res, HTTP_STATUS.BAD_REQUEST, 'Invalid email');
   }
   
   const sanitizedInput = sanitizeString(req.body.comment);
   ```

3. **Use environment variables**
   ```javascript
   // ✅ Good
   const jwtSecret = process.env.JWT_SECRET;
   
   // ❌ Never hardcode
   const jwtSecret = 'my-secret-key';
   ```

### Frontend
1. **Never store sensitive data in localStorage**
2. **Validate user inputs**
3. **Use HTTPS in production**
4. **Sanitize user-generated content**

---

## 📦 Git Commit Conventions

### Commit Message Format
```
<type>(<scope>): <subject>

<body>

<footer>
```

### Types
- **feat**: New feature
- **fix**: Bug fix
- **docs**: Documentation changes
- **style**: Code style changes (formatting)
- **refactor**: Code refactoring
- **test**: Adding or updating tests
- **chore**: Maintenance tasks

### Examples
```
feat(auth): add password reset functionality

Add forgot password and reset password endpoints
with email verification

Closes #123
```

```
fix(cart): resolve item quantity update issue

Fixed bug where cart item quantity wasn't updating
correctly after multiple rapid clicks

Fixes #456
```

---

## 🚀 Performance Optimization

### Backend
1. **Use database indexes**
2. **Implement caching** (Redis)
3. **Optimize queries** (select only needed fields)
4. **Use compression middleware**
5. **Implement pagination**

### Frontend
1. **Lazy load components**
2. **Optimize images** (use WebP, lazy loading)
3. **Code splitting**
4. **Memoization** (useMemo, useCallback)
5. **Virtual scrolling** for long lists

---

## 📚 Helpful Resources

- [React Documentation](https://react.dev)
- [Express.js Guide](https://expressjs.com)
- [Mongoose Documentation](https://mongoosejs.com)
- [Tailwind CSS](https://tailwindcss.com)
- [MDN Web Docs](https://developer.mozilla.org)

---

## 🤝 Code Review Checklist

Before submitting a PR:
- [ ] Code follows style guidelines
- [ ] All tests pass
- [ ] No console.logs in production code
- [ ] Error handling is implemented
- [ ] Comments are clear and helpful
- [ ] No hardcoded values
- [ ] Environment variables are documented
- [ ] Responsive design tested
- [ ] Performance optimized
- [ ] Security best practices followed

---

## 💡 Tips

1. **Keep functions small and focused**
2. **Write descriptive variable names**
3. **Add comments for complex logic**
4. **Use early returns to reduce nesting**
5. **Follow the DRY principle**
6. **Test your code thoroughly**
7. **Review your own code before submitting**

---

Happy Coding! 🎉
