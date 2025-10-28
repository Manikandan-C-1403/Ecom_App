const mongoose = require('mongoose');
require('dotenv').config();

// Import models
const User = require('../models/User');
const Product = require('../models/Product');
const Category = require('../models/Category');
const Order = require('../models/Order');
const Cart = require('../models/Cart');

async function createIndexes() {
  try {
    console.log('🔧 Creating database indexes for better performance...');

    // Connect to MongoDB
    await mongoose.connect(process.env.MONGODB_URI);
    console.log('✅ Connected to MongoDB');

    // User indexes
    console.log('📋 Creating User indexes...');
    await User.collection.createIndex({ email: 1 }, { unique: true });
    await User.collection.createIndex({ role: 1 });
    await User.collection.createIndex({ isEmailVerified: 1 });
    await User.collection.createIndex({ createdAt: -1 });
    console.log('✅ User indexes created');

    // Product indexes
    console.log('📋 Creating Product indexes...');
    await Product.collection.createIndex({
      name: 'text',
      description: 'text',
      tags: 'text'
    }, {
      background: true,
      name: 'ProductTextSearch'
    });
    await Product.collection.createIndex({ category: 1 });
    await Product.collection.createIndex({ price: 1 });
    await Product.collection.createIndex({ ratings: -1 });
    await Product.collection.createIndex({ sold: -1 });
    await Product.collection.createIndex({ featured: -1 });
    await Product.collection.createIndex({ status: 1 });
    await Product.collection.createIndex({ 'seo.slug': 1 }, { unique: true, sparse: true });
    await Product.collection.createIndex({ brand: 1 });
    await Product.collection.createIndex({ createdAt: -1 });
    console.log('✅ Product indexes created');

    // Category indexes
    console.log('📋 Creating Category indexes...');
    await Category.collection.createIndex({ slug: 1 }, { unique: true });
    await Category.collection.createIndex({ parent: 1 });
    await Category.collection.createIndex({ isActive: 1 });
    await Category.collection.createIndex({ sortOrder: 1 });
    await Category.collection.createIndex({ name: 1 });
    console.log('✅ Category indexes created');

    // Order indexes
    console.log('📋 Creating Order indexes...');
    await Order.collection.createIndex({ user: 1 });
    await Order.collection.createIndex({ orderStatus: 1 });
    await Order.collection.createIndex({ createdAt: -1 });
    await Order.collection.createIndex({ 'paymentInfo.status': 1 });
    await Order.collection.createIndex({ totalPrice: 1 });
    await Order.collection.createIndex({ orderNumber: 1 }, { unique: true, sparse: true });
    console.log('✅ Order indexes created');

    // Cart indexes
    console.log('📋 Creating Cart indexes...');
    await Cart.collection.createIndex({ user: 1 }, { unique: true });
    await Cart.collection.createIndex({ 'items.product': 1 });
    await Cart.collection.createIndex({ lastModified: -1 });
    console.log('✅ Cart indexes created');

    console.log('🎉 All database indexes created successfully!');
    console.log('📊 Performance improvements:');
    console.log('   • Faster text search on products');
    console.log('   • Quicker category and filtering queries');
    console.log('   • Improved sorting and pagination');
    console.log('   • Better user lookup performance');
    console.log('   • Enhanced order management queries');

  } catch (error) {
    console.error('❌ Error creating indexes:', error);
  } finally {
    await mongoose.connection.close();
    console.log('🔌 Database connection closed');
  }
}

// Run the index creation
if (require.main === module) {
  createIndexes();
}

module.exports = createIndexes;
