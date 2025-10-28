const mongoose = require('mongoose');
require('dotenv').config();

// Import models
const User = require('../models/User');
const Product = require('../models/Product');
const Category = require('../models/Category');

// Real categories data
const categories = [
  {
    name: 'Electronics',
    description: 'Latest gadgets and electronic devices including smartphones, laptops, and accessories',
    image: { 
      public_id: 'electronics', 
      url: 'https://images.unsplash.com/photo-1498049794561-7780e7231661?w=400&h=400&fit=crop' 
    },
    sortOrder: 1,
    slug: 'electronics',
    isActive: true
  },
  {
    name: 'Fashion',
    description: 'Trendy clothing, footwear, and fashion accessories for men and women',
    image: { 
      public_id: 'fashion', 
      url: 'https://images.unsplash.com/photo-1445205170230-053b83016050?w=400&h=400&fit=crop' 
    },
    sortOrder: 2,
    slug: 'fashion',
    isActive: true
  },
  {
    name: 'Home & Garden',
    description: 'Everything for your home including furniture, appliances, and garden essentials',
    image: { 
      public_id: 'home-garden', 
      url: 'https://images.unsplash.com/photo-1556912173-3bb406ef7e77?w=400&h=400&fit=crop' 
    },
    sortOrder: 3,
    slug: 'home-garden',
    isActive: true
  },
  {
    name: 'Sports & Outdoors',
    description: 'Sports equipment, fitness gear, and outdoor adventure essentials',
    image: { 
      public_id: 'sports', 
      url: 'https://images.unsplash.com/photo-1461896836934-ffe607ba8211?w=400&h=400&fit=crop' 
    },
    sortOrder: 4,
    slug: 'sports-outdoors',
    isActive: true
  },
  {
    name: 'Books & Media',
    description: 'Books, e-books, movies, music, and digital media content',
    image: { 
      public_id: 'books', 
      url: 'https://images.unsplash.com/photo-1495446815901-a7297e633e8d?w=400&h=400&fit=crop' 
    },
    sortOrder: 5,
    slug: 'books-media',
    isActive: true
  },
  {
    name: 'Health & Beauty',
    description: 'Health, beauty, and personal care products for wellness and self-care',
    image: { 
      public_id: 'health-beauty', 
      url: 'https://images.unsplash.com/photo-1556228720-195a672e8a03?w=400&h=400&fit=crop' 
    },
    sortOrder: 6,
    slug: 'health-beauty',
    isActive: true
  }
];

// Real products data
const products = [
  // Electronics
  {
    name: 'iPhone 15 Pro Max 256GB Natural Titanium',
    description: 'The most advanced iPhone with titanium design, A17 Pro chip, and pro camera system featuring 5x telephoto zoom. Includes 6.7-inch Super Retina XDR display, advanced computational photography, and all-day battery life.',
    price: 1199,
    discountPrice: 1099,
    images: [
      { public_id: 'iphone-15-pro-1', url: 'https://images.unsplash.com/photo-1592750475338-74b7b21085ab?w=500&h=500&fit=crop' },
      { public_id: 'iphone-15-pro-2', url: 'https://images.unsplash.com/photo-1611472173362-3f53dbd65d80?w=500&h=500&fit=crop' }
    ],
    category: 'Electronics',
    brand: 'Apple',
    stock: 25,
    specifications: [
      { name: 'Display', value: '6.7-inch Super Retina XDR OLED' },
      { name: 'Chip', value: 'A17 Pro chip with 6-core GPU' },
      { name: 'Camera', value: '48MP Main, 12MP Ultra Wide, 12MP Telephoto (5x)' },
      { name: 'Storage', value: '256GB' },
      { name: 'Battery', value: 'Up to 29 hours video playback' }
    ],
    tags: ['smartphone', 'apple', 'premium', '5g', 'ios', 'titanium'],
    seo: { slug: 'iphone-15-pro-max-256gb-natural-titanium' },
    featured: true,
    status: 'active'
  },
  {
    name: 'Samsung Galaxy S24 Ultra 512GB Titanium Black',
    description: 'Premium Android flagship with S Pen, 200MP camera, AI features, and 7 years of OS updates. Features stunning 6.8-inch display and powerful Snapdragon processor.',
    price: 1299,
    discountPrice: 1199,
    images: [
      { public_id: 'galaxy-s24-1', url: 'https://images.unsplash.com/photo-1610945415295-d9bbf067e59c?w=500&h=500&fit=crop' },
      { public_id: 'galaxy-s24-2', url: 'https://images.unsplash.com/photo-1511707171634-5f897ff02aa9?w=500&h=500&fit=crop' }
    ],
    category: 'Electronics',
    brand: 'Samsung',
    stock: 18,
    specifications: [
      { name: 'Display', value: '6.8-inch Dynamic LTPO AMOLED 2X' },
      { name: 'Processor', value: 'Snapdragon 8 Gen 3 for Galaxy' },
      { name: 'Camera', value: '200MP Main, 50MP Periscope Telephoto (5x)' },
      { name: 'Storage', value: '512GB' }
    ],
    tags: ['smartphone', 'samsung', 'android', 'ai', 's-pen'],
    seo: { slug: 'samsung-galaxy-s24-ultra-512gb-titanium-black' },
    featured: true,
    status: 'active'
  },
  {
    name: 'MacBook Pro 16-inch M3 Pro 512GB Space Black',
    description: 'Professional laptop with M3 Pro chip, stunning Liquid Retina XDR display, and all-day battery life. Perfect for creative professionals and developers.',
    price: 2499,
    discountPrice: 2299,
    images: [
      { public_id: 'macbook-pro-1', url: 'https://images.unsplash.com/photo-1517336714731-489689fd1ca8?w=500&h=500&fit=crop' },
      { public_id: 'macbook-pro-2', url: 'https://images.unsplash.com/photo-1496181133206-80ce9b88a853?w=500&h=500&fit=crop' }
    ],
    category: 'Electronics',
    brand: 'Apple',
    stock: 12,
    specifications: [
      { name: 'Chip', value: 'Apple M3 Pro with 12-core CPU, 18-core GPU' },
      { name: 'Display', value: '16.2-inch Liquid Retina XDR (3456×2234)' },
      { name: 'Memory', value: '18GB unified memory' },
      { name: 'Storage', value: '512GB SSD' }
    ],
    tags: ['laptop', 'apple', 'm3-pro', 'professional', 'macbook'],
    seo: { slug: 'macbook-pro-16-inch-m3-pro-512gb-space-black' },
    featured: true,
    status: 'active'
  },
  {
    name: 'Sony WH-1000XM5 Wireless Noise Canceling Headphones',
    description: 'Industry-leading noise canceling with exceptional sound quality, 30-hour battery life, and premium comfort. Perfect for travel and daily commute.',
    price: 399,
    discountPrice: 349,
    images: [
      { public_id: 'sony-wh1000xm5-1', url: 'https://images.unsplash.com/photo-1546435770-a3e426bf472b?w=500&h=500&fit=crop' },
      { public_id: 'sony-wh1000xm5-2', url: 'https://images.unsplash.com/photo-1484704849700-f032a568e944?w=500&h=500&fit=crop' }
    ],
    category: 'Electronics',
    brand: 'Sony',
    stock: 35,
    specifications: [
      { name: 'Battery Life', value: '30 hours (NC on), 40 hours (NC off)' },
      { name: 'Noise Canceling', value: 'Industry-leading ANC with Dual Noise Sensor' },
      { name: 'Drivers', value: '30mm drivers with Hi-Res Audio support' }
    ],
    tags: ['headphones', 'wireless', 'noise-canceling', 'sony', 'premium'],
    seo: { slug: 'sony-wh-1000xm5-wireless-noise-canceling-headphones' },
    featured: true,
    status: 'active'
  },

  // Fashion
  {
    name: 'Nike Air Max 270 React Running Shoes',
    description: 'Comfortable running shoes with Max Air cushioning and React foam for responsive energy return and all-day comfort. Modern design meets performance.',
    price: 150,
    discountPrice: 130,
    images: [
      { public_id: 'nike-air-max-1', url: 'https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=500&h=500&fit=crop' },
      { public_id: 'nike-air-max-2', url: 'https://images.unsplash.com/photo-1595950653106-6c09ebd614d3?w=500&h=500&fit=crop' }
    ],
    category: 'Fashion',
    brand: 'Nike',
    stock: 45,
    specifications: [
      { name: 'Technology', value: 'Nike React foam midsole with Max Air unit' },
      { name: 'Upper', value: 'Engineered mesh with no-sew overlays' },
      { name: 'Outsole', value: 'Rubber with Waffle pattern' }
    ],
    tags: ['sneakers', 'nike', 'athletic', 'comfortable', 'running'],
    seo: { slug: 'nike-air-max-270-react-running-shoes' },
    status: 'active'
  },
  {
    name: 'Levi\'s 501 Original Fit Jeans Dark Stonewash',
    description: 'Classic straight-fit jeans made from premium denim with authentic details and vintage-inspired finish. The original blue jean since 1873.',
    price: 89,
    discountPrice: 69,
    images: [
      { public_id: 'levis-501-1', url: 'https://images.unsplash.com/photo-1542272604-787c3835535d?w=500&h=500&fit=crop' },
      { public_id: 'levis-501-2', url: 'https://images.unsplash.com/photo-1473966968600-fa801b869a1a?w=500&h=500&fit=crop' }
    ],
    category: 'Fashion',
    brand: 'Levi\'s',
    stock: 60,
    specifications: [
      { name: 'Fit', value: 'Original fit - sits at waist, straight through hip and thigh' },
      { name: 'Material', value: '100% Cotton denim' },
      { name: 'Rise', value: 'Mid rise (11" front rise)' }
    ],
    tags: ['jeans', 'levis', 'classic', 'denim', 'straight-fit'],
    seo: { slug: 'levis-501-original-fit-jeans-dark-stonewash' },
    status: 'active'
  },

  // Home & Garden
  {
    name: 'Dyson V15 Detect Absolute Cordless Vacuum',
    description: 'Powerful cordless vacuum with laser dust detection, intelligent suction adjustment, and advanced filtration system. Perfect for deep cleaning.',
    price: 749,
    discountPrice: 649,
    images: [
      { public_id: 'dyson-v15-1', url: 'https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=500&h=500&fit=crop' },
      { public_id: 'dyson-v15-2', url: 'https://images.unsplash.com/photo-1581579438747-1dc8d17bbce4?w=500&h=500&fit=crop' }
    ],
    category: 'Home & Garden',
    brand: 'Dyson',
    stock: 15,
    specifications: [
      { name: 'Runtime', value: 'Up to 60 minutes (Eco mode)' },
      { name: 'Dust Bin', value: '0.76L capacity with hygienic point-and-shoot emptying' },
      { name: 'Technology', value: 'Laser dust detection, piezo sensor' }
    ],
    tags: ['vacuum', 'dyson', 'cordless', 'smart', 'laser-detection'],
    seo: { slug: 'dyson-v15-detect-absolute-cordless-vacuum' },
    status: 'active'
  },
  {
    name: 'Instant Pot Duo 7-in-1 Electric Pressure Cooker 6 Quart',
    description: 'Versatile multi-cooker with 7 functions: pressure cooker, slow cooker, rice cooker, steamer, sauté pan, yogurt maker, and warmer.',
    price: 99,
    discountPrice: 79,
    images: [
      { public_id: 'instant-pot-1', url: 'https://images.unsplash.com/photo-1556909114-f6e7ad7d3136?w=500&h=500&fit=crop' },
      { public_id: 'instant-pot-2', url: 'https://images.unsplash.com/photo-1556908153-3b6b2cf5ecd8?w=500&h=500&fit=crop' }
    ],
    category: 'Home & Garden',
    brand: 'Instant Pot',
    stock: 40,
    specifications: [
      { name: 'Capacity', value: '6 Quart (5.7L)' },
      { name: 'Functions', value: '7-in-1: Pressure, Slow Cook, Rice, Steam, Sauté, Yogurt, Warm' },
      { name: 'Material', value: 'Stainless steel inner pot' }
    ],
    tags: ['pressure-cooker', 'instant-pot', 'multi-cooker', 'kitchen'],
    seo: { slug: 'instant-pot-duo-7-in-1-electric-pressure-cooker-6-quart' },
    status: 'active'
  },

  // Sports & Outdoors
  {
    name: 'Yeti Tundra 65 Hard Cooler White',
    description: 'Premium hard-sided cooler with superior ice retention, rotomolded construction, and lifetime warranty. Perfect for camping and outdoor adventures.',
    price: 349,
    discountPrice: 329,
    images: [
      { public_id: 'yeti-tundra-1', url: 'https://images.unsplash.com/photo-1551698618-1dfe5d97d256?w=500&h=500&fit=crop' },
      { public_id: 'yeti-tundra-2', url: 'https://images.unsplash.com/photo-1544966503-7cc5ac882d5f?w=500&h=500&fit=crop' }
    ],
    category: 'Sports & Outdoors',
    brand: 'Yeti',
    stock: 20,
    specifications: [
      { name: 'Capacity', value: '57.6 quarts (77 cans)' },
      { name: 'Ice Retention', value: 'Up to 7 days' },
      { name: 'Material', value: 'Rotomolded polyethylene with polyurethane foam' }
    ],
    tags: ['cooler', 'yeti', 'ice-chest', 'outdoor', 'premium'],
    seo: { slug: 'yeti-tundra-65-hard-cooler-white' },
    status: 'active'
  },
  {
    name: 'Garmin Forerunner 265 GPS Running Smartwatch',
    description: 'Advanced GPS running watch with AMOLED display, comprehensive training metrics, and music storage. Track your fitness journey.',
    price: 449,
    discountPrice: 399,
    images: [
      { public_id: 'garmin-forerunner-1', url: 'https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=500&h=500&fit=crop' },
      { public_id: 'garmin-forerunner-2', url: 'https://images.unsplash.com/photo-1579586337278-3befd40fd17a?w=500&h=500&fit=crop' }
    ],
    category: 'Sports & Outdoors',
    brand: 'Garmin',
    stock: 28,
    specifications: [
      { name: 'Display', value: '1.3" AMOLED color touchscreen' },
      { name: 'Battery Life', value: 'Smartwatch: 13 days, GPS: 20 hours' },
      { name: 'Water Rating', value: '5 ATM (50 meters)' }
    ],
    tags: ['smartwatch', 'garmin', 'gps', 'running', 'fitness'],
    seo: { slug: 'garmin-forerunner-265-gps-running-smartwatch' },
    status: 'active'
  },

  // Books & Media
  {
    name: 'Atomic Habits by James Clear - Hardcover',
    description: 'Bestselling book on building good habits and breaking bad ones with practical, science-backed strategies. Transform your life one habit at a time.',
    price: 27,
    discountPrice: 22,
    images: [
      { public_id: 'atomic-habits-1', url: 'https://images.unsplash.com/photo-1544947950-fa07a98d237f?w=500&h=500&fit=crop' },
      { public_id: 'atomic-habits-2', url: 'https://images.unsplash.com/photo-1481627834876-b7833e8f5570?w=500&h=500&fit=crop' }
    ],
    category: 'Books & Media',
    brand: 'Avery',
    stock: 50,
    specifications: [
      { name: 'Pages', value: '320 pages' },
      { name: 'Publisher', value: 'Avery (Penguin Random House)' },
      { name: 'Language', value: 'English' },
      { name: 'Format', value: 'Hardcover' }
    ],
    tags: ['self-help', 'habits', 'productivity', 'bestseller', 'psychology'],
    seo: { slug: 'atomic-habits-by-james-clear-hardcover' },
    status: 'active'
  },

  // Health & Beauty
  {
    name: 'Dyson Airwrap Multi-Styler Complete Long',
    description: 'Revolutionary hair styling tool that uses air instead of extreme heat for curling, waving, smoothing, and drying. Protect your hair while styling.',
    price: 599,
    discountPrice: 549,
    images: [
      { public_id: 'dyson-airwrap-1', url: 'https://images.unsplash.com/photo-1522337360788-8b13dee7a37e?w=500&h=500&fit=crop' },
      { public_id: 'dyson-airwrap-2', url: 'https://images.unsplash.com/photo-1571019613454-1cb2f99b2d8b?w=500&h=500&fit=crop' }
    ],
    category: 'Health & Beauty',
    brand: 'Dyson',
    stock: 10,
    specifications: [
      { name: 'Technology', value: 'Coanda effect for controlled styling' },
      { name: 'Attachments', value: '6 styling attachments for long hair' },
      { name: 'Heat Settings', value: '3 precise heat settings' }
    ],
    tags: ['hair-styler', 'dyson', 'heat-free', 'curling', 'hair-care'],
    seo: { slug: 'dyson-airwrap-multi-styler-complete-long' },
    status: 'active'
  }
];

// Admin user
const adminUser = {
  name: 'Admin User',
  email: 'admin@estore.com',
  password: 'admin123',
  role: 'admin',
  phone: '+1234567890',
  isEmailVerified: true
};

async function populateDatabase() {
  try {
    console.log('🌱 Starting database population...\n');

    // Connect to MongoDB
    await mongoose.connect(process.env.MONGODB_URI);
    console.log('✅ Connected to MongoDB\n');

    // Check if data already exists
    const existingCategories = await Category.countDocuments();
    const existingProducts = await Product.countDocuments();
    
    if (existingCategories > 0 || existingProducts > 0) {
      console.log('⚠️  Database already contains data:');
      console.log(`   • Categories: ${existingCategories}`);
      console.log(`   • Products: ${existingProducts}`);
      console.log('\n🗑️  Clearing existing data and repopulating...\n');
      
      // Clear existing data
      await User.deleteMany({});
      await Category.deleteMany({});
      await Product.deleteMany({});
      console.log('✅ Cleared existing data\n');
    }

    // Create admin user
    const createdAdmin = await User.create(adminUser);
    console.log('✅ Created admin user');
    console.log(`   Email: ${adminUser.email}`);
    console.log(`   Password: ${adminUser.password}\n`);

    // Create categories
    const createdCategories = [];
    for (const categoryData of categories) {
      const category = await Category.create(categoryData);
      createdCategories.push(category);
    }
    console.log(`✅ Created ${createdCategories.length} categories\n`);

    // Create products with category references
    const productsWithCategories = products.map(product => {
      const category = createdCategories.find(cat => cat.name === product.category);
      return {
        ...product,
        category: category._id,
        createdBy: createdAdmin._id
      };
    });

    const createdProducts = await Product.insertMany(productsWithCategories);
    console.log(`✅ Created ${createdProducts.length} products\n`);

    // Update category product counts
    for (const category of createdCategories) {
      await category.updateProductCount();
    }
    console.log('✅ Updated category product counts\n');

    console.log('🎉 Database populated successfully!\n');
    console.log('📊 Summary:');
    console.log(`   • Admin User: 1`);
    console.log(`   • Categories: ${createdCategories.length}`);
    console.log(`   • Products: ${createdProducts.length}\n`);
    
    console.log('🔐 Admin Credentials:');
    console.log(`   Email: ${adminUser.email}`);
    console.log(`   Password: ${adminUser.password}\n`);
    
    console.log('🚀 You can now start your application!');

  } catch (error) {
    console.error('❌ Error populating database:', error);
  } finally {
    await mongoose.connection.close();
    console.log('\n🔌 Database connection closed');
  }
}

// Run the populate function
if (require.main === module) {
  populateDatabase();
}

module.exports = populateDatabase;
