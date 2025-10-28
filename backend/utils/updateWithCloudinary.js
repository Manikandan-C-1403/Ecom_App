const mongoose = require('mongoose');
const Product = require('../models/Product');
const fs = require('fs');
const path = require('path');
require('dotenv').config();

// Connect to MongoDB
const connectDB = async () => {
  try {
    const conn = await mongoose.connect(process.env.MONGODB_URI);
    console.log(`✅ MongoDB Connected: ${conn.connection.host}`);
  } catch (error) {
    console.error('❌ Database connection failed:', error.message);
    process.exit(1);
  }
};

// Update products with Cloudinary URLs
async function updateProductsWithCloudinaryImages() {
  try {
    console.log('🔄 Updating products with Cloudinary image URLs...');

    // Read the Cloudinary images JSON file
    const cloudinaryFilePath = path.join(__dirname, 'cloudinary-images.json');

    if (!fs.existsSync(cloudinaryFilePath)) {
      console.error('❌ cloudinary-images.json file not found. Please run uploadToCloudinary.js first.');
      return;
    }

    const cloudinaryData = JSON.parse(fs.readFileSync(cloudinaryFilePath, 'utf8'));

    let updatedCount = 0;

    // Update each product with its corresponding Cloudinary images
    for (const cloudinaryProduct of cloudinaryData) {
      const productName = cloudinaryProduct.name;

      // Find the product in the database
      const product = await Product.findOne({ name: productName });

      if (!product) {
        console.log(`⚠️ Product not found in database: ${productName}`);
        continue;
      }

      // Update the product's images with Cloudinary URLs
      const updatedImages = cloudinaryProduct.images.map((img, index) => ({
        public_id: img.public_id,
        url: img.url
      }));

      product.images = updatedImages;

      await product.save();
      updatedCount++;

      console.log(`✅ Updated ${productName} with ${updatedImages.length} Cloudinary images`);
    }

    console.log(`🎉 Successfully updated ${updatedCount} products with Cloudinary images!`);

  } catch (error) {
    console.error('❌ Error updating products:', error);
  } finally {
    mongoose.connection.close();
  }
}

// Run the update process
if (require.main === module) {
  connectDB().then(() => {
    updateProductsWithCloudinaryImages();
  });
}

module.exports = { updateProductsWithCloudinaryImages };
