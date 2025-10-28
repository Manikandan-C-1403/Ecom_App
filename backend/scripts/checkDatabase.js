const mongoose = require('mongoose');
const Product = require('../models/Product');
const Category = require('../models/Category');
const User = require('../models/User');
const Order = require('../models/Order');
require('dotenv').config();

const checkDatabase = async () => {
  try {
    console.log('🔍 Connecting to MongoDB...');
    await mongoose.connect(process.env.MONGODB_URI);
    console.log('✅ MongoDB Connected\n');

    // Check Categories
    console.log('━━━━━━━━━━━━━━━━━━━━━━━━━━━');
    console.log('📁 CATEGORIES CHECK');
    console.log('━━━━━━━━━━━━━━━━━━━━━━━━━━━');
    const categoriesCount = await Category.countDocuments();
    console.log(`Categories in database: ${categoriesCount}`);
    
    if (categoriesCount > 0) {
      const categories = await Category.find().select('name isActive');
      categories.forEach(cat => {
        console.log(`  ✅ ${cat.name} (${cat.isActive ? 'Active' : 'Inactive'})`);
      });
    } else {
      console.log('  ❌ No categories found! Run populateDatabase.js');
    }

    // Check Products
    console.log('\n━━━━━━━━━━━━━━━━━━━━━━━━━━━');
    console.log('📦 PRODUCTS CHECK');
    console.log('━━━━━━━━━━━━━━━━━━━━━━━━━━━');
    const productsCount = await Product.countDocuments();
    console.log(`Products in database: ${productsCount}`);
    
    if (productsCount > 0) {
      const products = await Product.find().select('name price stock category').limit(5);
      products.forEach(prod => {
        console.log(`  ✅ ${prod.name} - $${prod.price} (Stock: ${prod.stock})`);
      });
      if (productsCount > 5) {
        console.log(`  ... and ${productsCount - 5} more products`);
      }
    } else {
      console.log('  ❌ No products found! Run populateDatabase.js');
    }

    // Check Users
    console.log('\n━━━━━━━━━━━━━━━━━━━━━━━━━━━');
    console.log('👥 USERS CHECK');
    console.log('━━━━━━━━━━━━━━━━━━━━━━━━━━━');
    const usersCount = await User.countDocuments();
    console.log(`Users in database: ${usersCount}`);
    
    if (usersCount > 0) {
      const users = await User.find().select('name email role isActive');
      users.forEach(user => {
        console.log(`  ✅ ${user.email} (${user.role}) - ${user.isActive ? 'Active' : 'Inactive'}`);
      });
    } else {
      console.log('  ❌ No users found!');
    }

    // Check Orders
    console.log('\n━━━━━━━━━━━━━━━━━━━━━━━━━━━');
    console.log('📋 ORDERS CHECK');
    console.log('━━━━━━━━━━━━━━━━━━━━━━━━━━━');
    const ordersCount = await Order.countDocuments();
    console.log(`Orders in database: ${ordersCount}`);
    
    if (ordersCount > 0) {
      const orders = await Order.find().select('user totalPrice orderStatus').limit(5);
      for (const order of orders) {
        console.log(`  ✅ Order ${order._id} - $${order.totalPrice} (${order.orderStatus})`);
      }
    } else {
      console.log('  ℹ️  No orders yet (this is normal for new installations)');
    }

    // Check Product-Category Relationships
    console.log('\n━━━━━━━━━━━━━━━━━━━━━━━━━━━');
    console.log('🔗 RELATIONSHIPS CHECK');
    console.log('━━━━━━━━━━━━━━━━━━━━━━━━━━━');
    const productsWithCat = await Product.find().populate('category');
    const productsWithoutCat = productsWithCat.filter(p => !p.category);
    
    if (productsWithoutCat.length > 0) {
      console.log(`  ⚠️  ${productsWithoutCat.length} products without category`);
    } else if (productsCount > 0) {
      console.log('  ✅ All products have categories');
    }

    // Summary
    console.log('\n━━━━━━━━━━━━━━━━━━━━━━━━━━━');
    console.log('📊 SUMMARY');
    console.log('━━━━━━━━━━━━━━━━━━━━━━━━━━━');
    console.log(`Categories: ${categoriesCount}`);
    console.log(`Products: ${productsCount}`);
    console.log(`Users: ${usersCount}`);
    console.log(`Orders: ${ordersCount}`);
    
    console.log('\n━━━━━━━━━━━━━━━━━━━━━━━━━━━');
    console.log('✅ RECOMMENDATIONS');
    console.log('━━━━━━━━━━━━━━━━━━━━━━━━━━━');
    
    if (categoriesCount === 0 || productsCount === 0) {
      console.log('⚠️  Run: node backend/utils/populateDatabase.js');
    } else {
      console.log('✅ Database looks good!');
    }
    
    if (usersCount === 0) {
      console.log('⚠️  No users found. Register a user or run population script.');
    }

    process.exit(0);
  } catch (error) {
    console.error('\n❌ Database check failed:', error.message);
    process.exit(1);
  }
};

checkDatabase();
