# 🛒 E-Commerce MERN Stack Application

A professional, full-stack e-commerce platform built with MongoDB, Express.js, React, and Node.js.

> **Note**: This codebase has been refactored for better organization and maintainability. See [REFACTORING_SUMMARY.md](REFACTORING_SUMMARY.md) for details.

## Features

### User Features
- User authentication and authorization
- Product catalog with search and filtering
- Shopping cart and checkout
- Order tracking and history
- Product reviews and ratings
- Wishlist functionality

### Admin Features
- Product management (CRUD operations)
- Order management
- User management
- Analytics dashboard
- Inventory tracking

## Tech Stack

### Frontend
- React 18 with functional components
- Vite for build tooling
- Tailwind CSS for styling
- React Router DOM for routing
- Context API for state management
- Axios for API calls
- React Hook Form for form handling
- Lucide React for icons

### Backend
- Node.js with Express.js
- MongoDB with Mongoose ODM
- JWT for authentication
- bcrypt for password hashing
- Multer for file uploads
- Stripe for payments
- Nodemailer for emails

## Getting Started

### Prerequisites
- Node.js (v16 or higher)
- MongoDB (running instance)
- npm or yarn

### Installation

1. Clone the repository
```bash
git clone <repository-url>
cd ecom-app
```

2. Install backend dependencies
```bash
cd backend
npm install
```

3. Install frontend dependencies
```bash
cd ../frontend
npm install
```

4. Set up environment variables
- Copy `.env.example` to `.env` in both frontend and backend directories
- Fill in your environment variables (MongoDB URI, JWT Secret, etc.)

5. Create database indexes (recommended for better performance)
```bash
cd backend
npm run index
```

6. Start the development servers
```bash
# Backend (from backend directory)
npm run dev

# Frontend (from frontend directory)
npm run dev
```

**Note:** The application uses real data from MongoDB. Make sure to populate your database with products and categories through the admin panel or API endpoints.

## 📁 Project Structure

```
ecom-app/
├── backend/
│   ├── config/           # ⚙️  Configuration files
│   ├── controllers/      # 🎮 Request handlers
│   ├── helpers/          # 🛠️  Utility functions
│   ├── middleware/       # 🔒 Authentication & validation
│   ├── models/           # 📊 Database schemas
│   ├── routes/           # 🛣️  API routes
│   ├── utils/            # 🔧 Utility scripts
│   └── server.js         # 🚀 App entry point
├── frontend/
│   ├── src/
│   │   ├── components/   # 🧩 Reusable UI components
│   │   ├── config/       # ⚙️  Frontend configuration
│   │   ├── context/      # 🌐 Global state management
│   │   ├── lib/          # 📚 Utilities and helpers
│   │   ├── pages/        # 📄 Page components
│   │   └── services/     # 🔌 API service layer
│   └── package.json
├── CODE_STRUCTURE.md     # 📖 Architecture documentation
├── DEVELOPER_GUIDE.md    # 👨‍💻 Coding standards
├── REFACTORING_SUMMARY.md # 🔄 Refactoring changes
├── QUICK_REFERENCE.md    # ⚡ Quick reference guide
└── README.md             # 📋 This file
```

> **For detailed structure explanation, see [CODE_STRUCTURE.md](CODE_STRUCTURE.md)**

## API Endpoints

### Authentication
- `POST /api/auth/register` - User registration
- `POST /api/auth/login` - User login
- `POST /api/auth/logout` - User logout
- `POST /api/auth/forgot-password` - Password reset

### Products
- `GET /api/products` - Get all products
- `GET /api/products/:id` - Get single product
- `POST /api/products` - Create product (Admin)
- `PUT /api/products/:id` - Update product (Admin)
- `DELETE /api/products/:id` - Delete product (Admin)

### Orders
- `GET /api/orders` - Get user orders
- `POST /api/orders` - Create new order
- `GET /api/orders/:id` - Get single order
- `PUT /api/orders/:id` - Update order status (Admin)

## Environment Variables

### Backend (.env)
```
NODE_ENV=development
PORT=5000
MONGODB_URI=mongodb://localhost:27017/ecommerce
JWT_SECRET=your_jwt_secret
STRIPE_SECRET_KEY=your_stripe_secret_key
EMAIL_HOST=smtp.gmail.com
EMAIL_PORT=587
EMAIL_USER=your_email@gmail.com
EMAIL_PASS=your_email_password
```

### Frontend (.env)
```
VITE_API_URL=http://localhost:5000/api
VITE_STRIPE_PUBLISHABLE_KEY=your_stripe_publishable_key
```

## 📚 Documentation

This project includes comprehensive documentation:

- **[README.md](README.md)** - Project overview and setup (this file)
- **[CODE_STRUCTURE.md](CODE_STRUCTURE.md)** - Detailed architecture and organization
- **[DEVELOPER_GUIDE.md](DEVELOPER_GUIDE.md)** - Coding standards and best practices
- **[QUICK_REFERENCE.md](QUICK_REFERENCE.md)** - Quick reference for common tasks
- **[MIGRATION_EXAMPLES.md](MIGRATION_EXAMPLES.md)** - Migration guide with examples
- **[REFACTORING_SUMMARY.md](REFACTORING_SUMMARY.md)** - Summary of refactoring improvements
- **[BUILD_DEPLOY.md](BUILD_DEPLOY.md)** - Build and deployment instructions
- **[DOCUMENTATION_INDEX.md](DOCUMENTATION_INDEX.md)** - Complete documentation guide

## 🎯 Key Features of This Codebase

- ✅ **Well-Organized**: Clear folder structure with separation of concerns
- ✅ **Maintainable**: Centralized configuration and constants
- ✅ **Documented**: Comprehensive documentation for all aspects
- ✅ **Scalable**: Easy to extend with new features
- ✅ **Production-Ready**: Optimized and ready for deployment
- ✅ **Developer-Friendly**: Clear patterns and conventions

## 🤝 Contributing

1. Read the [DEVELOPER_GUIDE.md](DEVELOPER_GUIDE.md) for coding standards
2. Fork the repository
3. Create a feature branch (`git checkout -b feature/AmazingFeature`)
4. Commit your changes (`git commit -m 'Add some AmazingFeature'`)
5. Push to the branch (`git push origin feature/AmazingFeature`)
6. Open a Pull Request

## 📄 License

This project is licensed under the MIT License.

## 🙏 Acknowledgments

Built with modern best practices and professional code organization.

---

**Happy Coding!** 🚀
