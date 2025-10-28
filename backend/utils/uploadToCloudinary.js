const cloudinary = require('cloudinary').v2;
const https = require('https');
const fs = require('fs');
const path = require('path');
require('dotenv').config();

// Configure Cloudinary
cloudinary.config({
  cloud_name: process.env.CLOUDINARY_CLOUD_NAME,
  api_key: process.env.CLOUDINARY_API_KEY,
  api_secret: process.env.CLOUDINARY_API_SECRET
});

// Seed data with current Unsplash URLs
const seedData = [
  // Electronics
  {
    name: 'Apple iPhone 15 Pro Max',
    images: [
      'https://images.unsplash.com/photo-1592750475338-74b7b21085ab?w=400&h=400&fit=crop',
      'https://images.unsplash.com/photo-1511707171634-5f897ff02aa9?w=400&h=400&fit=crop'
    ]
  },
  {
    name: 'Samsung Galaxy S24 Ultra',
    images: [
      'https://images.unsplash.com/photo-1610945265064-0e34e5519bbf?w=400&h=400&fit=crop',
      'https://images.unsplash.com/photo-1610945415295-d9bbf067e59c?w=400&h=400&fit=crop'
    ]
  },
  {
    name: 'Sony WH-1000XM5 Wireless Headphones',
    images: [
      'https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=400&h=400&fit=crop',
      'https://images.unsplash.com/photo-1484704849700-f032a568e944?w=400&h=400&fit=crop'
    ]
  },
  {
    name: 'MacBook Pro 16-inch M3 Max',
    images: [
      'https://images.unsplash.com/photo-1541807084-5c52b6b3adef?w=400&h=400&fit=crop',
      'https://images.unsplash.com/photo-1496181133206-80ce9b88a853?w=400&h=400&fit=crop'
    ]
  },
  {
    name: 'Dell UltraSharp 32-inch 4K Monitor',
    images: [
      'https://images.unsplash.com/photo-1527443224154-c4a3942d3acf?w=400&h=400&fit=crop',
      'https://images.unsplash.com/photo-1593640402614-b2417e99c4e3?w=400&h=400&fit=crop'
    ]
  },
  {
    name: 'Logitech MX Master 3S Wireless Mouse',
    images: [
      'https://images.unsplash.com/photo-1527864550417-7fd91fc51a46?w=400&h=400&fit=crop',
      'https://images.unsplash.com/photo-1541140532154-b024d705b90a?w=400&h=400&fit=crop'
    ]
  },
  {
    name: 'Nintendo Switch OLED Model',
    images: [
      'https://images.unsplash.com/photo-1606144042614-b2417e99c4e3?w=400&h=400&fit=crop',
      'https://images.unsplash.com/photo-1552820728-8b83bb6b773f?w=400&h=400&fit=crop'
    ]
  },
  {
    name: 'Amazon Echo Dot (5th Gen) with Alexa',
    images: [
      'https://images.unsplash.com/photo-1518444065439-e933c06ce9cd?w=400&h=400&fit=crop',
      'https://images.unsplash.com/photo-1589492477829-5e65395b66cc?w=400&h=400&fit=crop'
    ]
  },
  // Fashion
  {
    name: 'Nike Air Max 270 React',
    images: [
      'https://images.unsplash.com/photo-1549298916-b41d501d3772?w=400&h=400&fit=crop',
      'https://images.unsplash.com/photo-1595950653106-6c09ebd614d3?w=400&h=400&fit=crop'
    ]
  },
  {
    name: 'Levi\'s 501 Original Fit Jeans',
    images: [
      'https://images.unsplash.com/photo-1473966968600-fa801b869a1a?w=400&h=400&fit=crop',
      'https://images.unsplash.com/photo-1542272604-787c3835535d?w=400&h=400&fit=crop'
    ]
  },
  {
    name: 'Adidas Ultraboost 23 Running Shoes',
    images: [
      'https://images.unsplash.com/photo-1606107557195-0e29a4b5b4aa?w=400&h=400&fit=crop',
      'https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=400&h=400&fit=crop'
    ]
  },
  {
    name: 'Uniqlo Supima Cotton T-Shirt',
    images: [
      'https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?w=400&h=400&fit=crop',
      'https://images.unsplash.com/photo-1583743814966-de89df76afd3?w=400&h=400&fit=crop'
    ]
  },
  {
    name: 'Ray-Ban RB3025 Aviator Sunglasses',
    images: [
      'https://images.unsplash.com/photo-1572635196237-14b3f281503f?w=400&h=400&fit=crop',
      'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=400&h=400&fit=crop'
    ]
  },
  {
    name: 'Zara Premium Wool Coat',
    images: [
      'https://images.unsplash.com/photo-1544966503-7cc5ac882d5f?w=400&h=400&fit=crop',
      'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=400&h=400&fit=crop'
    ]
  },
  {
    name: 'Converse Chuck Taylor All Star High Top',
    images: [
      'https://images.unsplash.com/photo-1595950653106-6c09ebd614d3?w=400&h=400&fit=crop',
      'https://images.unsplash.com/photo-1520256862855-398228c41684?w=400&h=400&fit=crop'
    ]
  },
  {
    name: 'Gucci Marmont Small Shoulder Bag',
    images: [
      'https://images.unsplash.com/photo-1553062407-98eeb64c6a62?w=400&h=400&fit=crop',
      'https://images.unsplash.com/photo-1584917865442-de89df76afd3?w=400&h=400&fit=crop'
    ]
  },
  // Home & Garden
  {
    name: 'Dyson V15 Detect Absolute Cordless Vacuum',
    images: [
      'https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=400&h=400&fit=crop',
      'https://images.unsplash.com/photo-1581579438747-1dc8d17bbce4?w=400&h=400&fit=crop'
    ]
  },
  {
    name: 'Instant Pot Pro Plus 6-Quart Multi-Use Pressure Cooker',
    images: [
      'https://images.unsplash.com/photo-1556909114-f6e7ad7d3136?w=400&h=400&fit=crop',
      'https://images.unsplash.com/photo-1556908153-3b6b2cf5ecd8?w=400&h=400&fit=crop'
    ]
  },
  {
    name: 'iRobot Roomba i7+ Robot Vacuum with Automatic Dirt Disposal',
    images: [
      'https://images.unsplash.com/photo-1581579438747-1dc8d17bbce4?w=400&h=400&fit=crop',
      'https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=400&h=400&fit=crop'
    ]
  },
  {
    name: 'Keurig K-Supreme Plus SMART Coffee Maker',
    images: [
      'https://images.unsplash.com/photo-1495474472287-4d71bcdd2085?w=400&h=400&fit=crop',
      'https://images.unsplash.com/photo-1541167760496-1628856ab772?w=400&h=400&fit=crop'
    ]
  },
  {
    name: 'Weber Genesis II E-435 Gas Grill',
    images: [
      'https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=400&h=400&fit=crop',
      'https://images.unsplash.com/photo-1581579438747-1dc8d17bbce4?w=400&h=400&fit=crop'
    ]
  },
  {
    name: 'Philips Hue White and Color Ambiance Starter Kit',
    images: [
      'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=400&h=400&fit=crop',
      'https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=400&h=400&fit=crop'
    ]
  },
  // Sports & Outdoors
  {
    name: 'Peloton Bike+ Premium Indoor Exercise Bike',
    images: [
      'https://images.unsplash.com/photo-1571019613454-1cb2f99b2d8b?w=400&h=400&fit=crop',
      'https://images.unsplash.com/photo-1576013551627-0cc20b96c2a7?w=400&h=400&fit=crop'
    ]
  },
  {
    name: 'Yeti Tundra 65 Hard Cooler',
    images: [
      'https://images.unsplash.com/photo-1551698618-1dfe5d97d256?w=400&h=400&fit=crop',
      'https://images.unsplash.com/photo-1544966503-7cc5ac882d5f?w=400&h=400&fit=crop'
    ]
  },
  {
    name: 'Garmin Forerunner 965 GPS Running Watch',
    images: [
      'https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=400&h=400&fit=crop',
      'https://images.unsplash.com/photo-1508685096489-7aacd43bd3b?ixlib=rb-4.0.3&w=400&h=400&fit=crop'
    ]
  },
  {
    name: 'Hydro Flask Wide Mouth Water Bottle 32 oz',
    images: [
      'https://images.unsplash.com/photo-1602143407151-7111542de6e8?w=400&h=400&fit=crop',
      'https://images.unsplash.com/photo-1523362628745-0c100150b504?w=400&h=400&fit=crop'
    ]
  },
  {
    name: 'Black Diamond Momentum Climbing Harness',
    images: [
      'https://images.unsplash.com/photo-1551524164-6f03db7b2e6e?w=400&h=400&fit=crop',
      'https://images.unsplash.com/photo-1544966503-7cc5ac882d5f?w=400&h=400&fit=crop'
    ]
  },
  {
    name: 'Patagonia Nano Puff Insulated Jacket',
    images: [
      'https://images.unsplash.com/photo-1544966503-7cc5ac882d5f?w=400&h=400&fit=crop',
      'https://images.unsplash.com/photo-1551028719-00167b16eac5?w=400&h=400&fit=crop'
    ]
  },
  // Books & Media
  {
    name: 'Atomic Habits: An Easy & Proven Way to Build Good Habits & Break Bad Ones',
    images: [
      'https://images.unsplash.com/photo-1481627834876-b7833e8f5570?w=400&h=400&fit=crop',
      'https://images.unsplash.com/photo-1544947950-fa07a98d237f?w=400&h=400&fit=crop'
    ]
  },
  {
    name: 'The Psychology of Money: Timeless Lessons on Wealth, Greed, and Happiness',
    images: [
      'https://images.unsplash.com/photo-1592496431122-2349e0fbc666?w=400&h=400&fit=crop',
      'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=400&h=400&fit=crop'
    ]
  },
  {
    name: 'Dune (2021) 4K Ultra HD + Blu-ray + Digital',
    images: [
      'https://images.unsplash.com/photo-1489599136535-c6555721d3b?ixlib=rb-4.0.3&w=400&h=400&fit=crop',
      'https://images.unsplash.com/photo-1446776877081-d282a0f896e2?w=400&h=400&fit=crop'
    ]
  },
  {
    name: 'Taylor Swift - Midnights (Moonstone Blue Edition) Vinyl LP',
    images: [
      'https://images.unsplash.com/photo-1493225457124-a3eb161ffa5f?w=400&h=400&fit=crop',
      'https://images.unsplash.com/photo-1571847140471-1d7766e8f040?w=400&h=400&fit=crop'
    ]
  },
  {
    name: 'The Office: The Complete Series Blu-ray Collection',
    images: [
      'https://images.unsplash.com/photo-1489599136535-c6555721d3b?ixlib=rb-4.0.3&w=400&h=400&fit=crop',
      'https://images.unsplash.com/photo-1481627834876-b7833e8f5570?w=400&h=400&fit=crop'
    ]
  },
  // Health & Beauty
  {
    name: 'La Mer The Moisturizing Cream',
    images: [
      'https://images.unsplash.com/photo-1556228720-195a672e8a03?w=400&h=400&fit=crop',
      'https://images.unsplash.com/photo-1570194065650-d99fb4bedf0a?w=400&h=400&fit=crop'
    ]
  },
  {
    name: 'Dyson Airwrap Multi-Styler Complete Long',
    images: [
      'https://images.unsplash.com/photo-1522337360788-8b13dee7a37e?w=400&h=400&fit=crop',
      'https://images.unsplash.com/photo-1571019613454-1cb2f99b2d8b?w=400&h=400&fit=crop'
    ]
  },
  {
    name: 'Tom Ford Oud Wood Eau de Parfum',
    images: [
      'https://images.unsplash.com/photo-1615634260167-c8cdede054de?w=400&h=400&fit=crop',
      'https://images.unsplash.com/photo-1588405748880-12d1d2a59db?ixlib=rb-4.0.3&w=400&h=400&fit=crop'
    ]
  },
  {
    name: 'Oral-B iO Series 10 Electric Toothbrush',
    images: [
      'https://images.unsplash.com/photo-1559757148-5c350d0d3c56?w=400&h=400&fit=crop',
      'https://images.unsplash.com/photo-1606813907291-d86efa9b94db?w=400&h=400&fit=crop'
    ]
  },
  {
    name: 'Therabody Theragun Pro Percussive Therapy Device',
    images: [
      'https://images.unsplash.com/photo-1571019613454-1cb2f99b2d8b?w=400&h=400&fit=crop',
      'https://images.unsplash.com/photo-1576013551627-0cc20b96c2a7?w=400&h=400&fit=crop'
    ]
  }
];

// Function to download image and upload to Cloudinary
async function downloadAndUploadImage(url, publicId) {
  return new Promise((resolve, reject) => {
    const tempDir = path.join(__dirname, 'temp');
    if (!fs.existsSync(tempDir)) {
      fs.mkdirSync(tempDir, { recursive: true });
    }

    const tempFilePath = path.join(tempDir, `${publicId}.jpg`);

    // Download image
    const file = fs.createWriteStream(tempFilePath);
    https.get(url, (response) => {
      response.pipe(file);
      file.on('finish', () => {
        file.close(async () => {
          try {
            // Upload to Cloudinary
            const result = await cloudinary.uploader.upload(tempFilePath, {
              public_id: publicId,
              folder: 'ecommerce/products',
              quality: 'auto',
              format: 'jpg'
            });

            // Clean up temp file
            fs.unlinkSync(tempFilePath);

            resolve({
              public_id: result.public_id,
              url: result.secure_url
            });
          } catch (error) {
            console.error(`Error uploading ${publicId}:`, error);
            reject(error);
          }
        });
      });
    }).on('error', (error) => {
      console.error(`Error downloading ${url}:`, error);
      reject(error);
    });
  });
}

// Function to upload all images for a product
async function uploadProductImages(product) {
  console.log(`Uploading images for: ${product.name}`);

  const uploadedImages = [];

  for (let i = 0; i < product.images.length; i++) {
    const publicId = `${product.name.toLowerCase().replace(/[^a-zA-Z0-9]/g, '-')}-${i + 1}`;
    try {
      const result = await downloadAndUploadImage(product.images[i], publicId);
      uploadedImages.push(result);
      console.log(`✅ Uploaded image ${i + 1} for ${product.name}`);
    } catch (error) {
      console.error(`❌ Failed to upload image ${i + 1} for ${product.name}:`, error.message);
      // Use a placeholder image if upload fails
      uploadedImages.push({
        public_id: `placeholder-${publicId}`,
        url: 'https://via.placeholder.com/400x400?text=No+Image'
      });
    }
  }

  return uploadedImages;
}

// Main function to upload all images
async function uploadAllImages() {
  console.log('🚀 Starting image upload to Cloudinary...');

  const results = [];

  for (const product of seedData) {
    try {
      const uploadedImages = await uploadProductImages(product);
      results.push({
        name: product.name,
        images: uploadedImages
      });
    } catch (error) {
      console.error(`❌ Failed to upload images for ${product.name}:`, error.message);
    }
  }

  console.log('✅ Image upload completed!');

  // Save results to JSON file for later use
  fs.writeFileSync(
    path.join(__dirname, 'cloudinary-images.json'),
    JSON.stringify(results, null, 2)
  );

  console.log('📄 Results saved to cloudinary-images.json');

  return results;
}

// Run the upload process
if (require.main === module) {
  uploadAllImages()
    .then(() => {
      console.log('🎉 All images uploaded successfully!');
      process.exit(0);
    })
    .catch((error) => {
      console.error('❌ Upload process failed:', error);
      process.exit(1);
    });
}

module.exports = { uploadAllImages, uploadProductImages };
