# Code Structure Documentation

## 📁 Project Organization

This document provides a comprehensive overview of the codebase structure for the MERN E-commerce application.

---

## Backend Structure

```
backend/
├── config/                  # Configuration files
│   ├── database.js         # MongoDB connection with retry logic
│   ├── constants.js        # Application-wide constants
│   └── index.js            # Config barrel export
│
├── controllers/            # Request handlers
│   ├── auth.js            # Authentication controller
│   ├── cart.js            # Cart operations controller
│   ├── categories.js      # Category management
│   ├── orders.js          # Order processing
│   ├── products.js        # Product CRUD operations
│   └── users.js           # User management
│
├── helpers/               # Utility functions
│   ├── asyncHandler.js    # Async error wrapper
│   ├── logger.js          # Application logging
│   ├── response.js        # Standardized API responses
│   ├── validation.js      # Common validation functions
│   └── index.js           # Helpers barrel export
│
├── middleware/            # Express middleware
│   ├── auth.js           # Authentication & authorization
│   ├── errorHandler.js   # Global error handling
│   ├── notFound.js       # 404 handler
│   └── validation.js     # Request validation
│
├── models/               # Mongoose schemas
│   ├── Cart.js          # Cart model
│   ├── Category.js      # Category model
│   ├── Order.js         # Order model
│   ├── Product.js       # Product model
│   └── User.js          # User model
│
├── routes/              # API route definitions
│   ├── auth.js         # Auth routes
│   ├── cart.js         # Cart routes
│   ├── categories.js   # Category routes
│   ├── orders.js       # Order routes
│   ├── products.js     # Product routes
│   ├── upload.js       # File upload routes
│   └── users.js        # User routes
│
├── utils/              # Utility scripts
│   ├── createIndexes.js      # Database indexes
│   ├── populateDatabase.js   # Seed data
│   ├── sendEmail.js          # Email service
│   ├── updateWithCloudinary.js
│   └── uploadToCloudinary.js
│
├── uploads/            # Local file uploads
├── .env               # Environment variables
├── package.json       # Dependencies
└── server.js          # Application entry point
```

### Backend Key Concepts

#### 1. **Configuration (config/)**
Centralized configuration management:
- **database.js**: MongoDB connection with automatic retry and event listeners
- **constants.js**: All application constants (status codes, messages, limits)
- Single source of truth for configuration values

#### 2. **Controllers**
Business logic layer:
- Handle incoming requests
- Process data
- Call models
- Return responses using helper functions

#### 3. **Helpers**
Reusable utility functions:
- **asyncHandler**: Wraps async functions to catch errors
- **response**: Standardized response formatting
- **logger**: Consistent logging across the app
- **validation**: Common validation logic

#### 4. **Middleware**
Request/response processing:
- **auth.js**: JWT verification, role-based access control
- **errorHandler.js**: Centralized error handling
- **validation.js**: Request data validation

#### 5. **Models**
Data layer with Mongoose:
- Schema definitions
- Virtual properties
- Instance methods
- Static methods
- Pre/post hooks

---

## Frontend Structure

```
frontend/
├── src/
│   ├── components/          # Reusable UI components
│   │   ├── auth/           # Auth-specific components
│   │   │   ├── AdminRoute.jsx
│   │   │   └── ProtectedRoute.jsx
│   │   ├── layout/         # Layout components
│   │   │   ├── Footer.jsx
│   │   │   ├── Header.jsx
│   │   │   └── Layout.jsx
│   │   ├── ErrorBoundary.jsx
│   │   └── ProductCard.jsx
│   │
│   ├── config/             # Configuration files
│   │   ├── constants.js    # App constants
│   │   └── index.js        # Config barrel export
│   │
│   ├── context/            # React Context providers
│   │   ├── AuthContext.jsx     # Authentication state
│   │   ├── CartContext.jsx     # Shopping cart state
│   │   └── WishlistContext.jsx # Wishlist state
│   │
│   ├── lib/                # Utilities and helpers
│   │   ├── axios.js        # Axios instance with interceptors
│   │   ├── utils.js        # Helper functions
│   │   └── index.js        # Lib barrel export
│   │
│   ├── pages/              # Page components
│   │   ├── admin/          # Admin pages
│   │   │   ├── Dashboard.jsx
│   │   │   ├── Products.jsx
│   │   │   ├── Orders.jsx
│   │   │   ├── Users.jsx
│   │   │   ├── Categories.jsx
│   │   │   └── Settings.jsx
│   │   ├── auth/           # Auth pages
│   │   │   ├── Login.jsx
│   │   │   ├── Register.jsx
│   │   │   ├── ForgotPassword.jsx
│   │   │   ├── ResetPassword.jsx
│   │   │   └── VerifyEmail.jsx
│   │   ├── user/           # User dashboard pages
│   │   │   ├── Profile.jsx
│   │   │   ├── Orders.jsx
│   │   │   ├── OrderDetail.jsx
│   │   │   └── Wishlist.jsx
│   │   ├── About.jsx
│   │   ├── Cart.jsx
│   │   ├── Checkout.jsx
│   │   ├── Contact.jsx
│   │   ├── Home.jsx
│   │   ├── NotFound.jsx
│   │   ├── OrderSuccess.jsx
│   │   ├── ProductDetail.jsx
│   │   ├── Products.jsx
│   │   └── Search.jsx
│   │
│   ├── services/           # API service layer
│   │   ├── auth.service.js      # Authentication APIs
│   │   ├── cart.service.js      # Cart APIs
│   │   ├── category.service.js  # Category APIs
│   │   ├── order.service.js     # Order APIs
│   │   ├── product.service.js   # Product APIs
│   │   ├── user.service.js      # User APIs
│   │   └── index.js             # Services barrel export
│   │
│   ├── App.jsx             # Root component with routes
│   ├── main.jsx            # React entry point
│   └── index.css           # Global styles
│
├── public/                 # Static assets
├── .env                   # Environment variables
├── package.json           # Dependencies
├── tailwind.config.js     # Tailwind CSS config
└── vite.config.js         # Vite configuration
```

### Frontend Key Concepts

#### 1. **Component Organization**
- **components/**: Reusable, presentational components
- **pages/**: Route-level components
- **layout/**: App structure components (Header, Footer, Layout)

#### 2. **State Management**
- **Context API**: Global state (Auth, Cart, Wishlist)
- **Local State**: Component-specific state with useState
- **React Query**: Server state caching (optional)

#### 3. **Service Layer (services/)**
Organized API calls by domain:
- Separation of concerns
- Easy to test and maintain
- Centralized error handling via axios interceptors

#### 4. **Configuration (config/)**
- All constants in one place
- Easy to update values
- Type-safe with JSDoc comments

#### 5. **Utilities (lib/)**
- **axios.js**: Configured axios instance
- **utils.js**: Helper functions (formatPrice, formatDate, etc.)

---

## Design Patterns Used

### Backend Patterns

1. **MVC Architecture**
   - Models: Data layer
   - Controllers: Business logic
   - Routes: URL mapping

2. **Middleware Pattern**
   - Request/response processing pipeline
   - Reusable authentication, validation, error handling

3. **Factory Pattern**
   - Response helper functions
   - Standardized API responses

4. **Repository Pattern (via Mongoose)**
   - Data access abstraction
   - Model methods for database operations

### Frontend Patterns

1. **Container/Presentational Components**
   - Smart components (with logic)
   - Dumb components (pure UI)

2. **Provider Pattern**
   - Context API for global state
   - Avoiding prop drilling

3. **Custom Hooks**
   - Reusable stateful logic
   - Separation of concerns

4. **Service Layer Pattern**
   - API calls separated from components
   - Easy to mock for testing

---

## File Naming Conventions

### Backend
- **Controllers**: `controllerName.js` (e.g., `auth.js`)
- **Models**: `ModelName.js` (PascalCase, e.g., `User.js`)
- **Routes**: `routeName.js` (e.g., `products.js`)
- **Middleware**: `middlewareName.js` (e.g., `auth.js`)

### Frontend
- **Components**: `ComponentName.jsx` (PascalCase)
- **Pages**: `PageName.jsx` (PascalCase)
- **Services**: `domain.service.js` (e.g., `auth.service.js`)
- **Utils**: `utilName.js` (camelCase)
- **Context**: `ContextName.jsx` (e.g., `AuthContext.jsx`)

---

## Import/Export Patterns

### Barrel Exports (index.js)
Used for cleaner imports:

```javascript
// Instead of:
import { asyncHandler } from '../helpers/asyncHandler';
import { logger } from '../helpers/logger';

// Use:
import { asyncHandler, logger } from '../helpers';
```

### Named vs Default Exports
- **Named exports**: For multiple exports from a file
- **Default exports**: For single main export (React components)

---

## Code Organization Principles

1. **Separation of Concerns**
   - Each file has a single responsibility
   - Business logic separated from presentation

2. **DRY (Don't Repeat Yourself)**
   - Reusable helpers and utilities
   - Shared constants and configurations

3. **Modularity**
   - Small, focused modules
   - Easy to test and maintain

4. **Scalability**
   - Easy to add new features
   - Clear structure for team collaboration

5. **Consistency**
   - Standardized naming conventions
   - Consistent code style

---

## Best Practices

### Backend
- Use async/await with asyncHandler wrapper
- Validate all inputs
- Use constants instead of magic numbers/strings
- Standardized error responses
- Comprehensive logging

### Frontend
- Lazy load page components
- Use Context API for global state
- Separate API calls into service layer
- Use constants for routes and messages
- Error boundaries for error handling

---

## Next Steps for Developers

1. **Read**: Start with `README.md` for setup instructions
2. **Explore**: Navigate through this structure document
3. **Review**: Check `API_DOCS.md` for API endpoint details
4. **Follow**: See `DEVELOPER_GUIDE.md` for coding standards
5. **Build**: Start developing with confidence!
