const mongoose = require('mongoose');

const cartItemSchema = new mongoose.Schema({
  product: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'Product',
    required: true
  },
  quantity: {
    type: Number,
    required: true,
    min: [1, 'Quantity must be at least 1'],
    default: 1
  },
  price: {
    type: Number,
    required: true,
    min: [0, 'Price cannot be negative']
  },
  addedAt: {
    type: Date,
    default: Date.now
  }
});

const cartSchema = new mongoose.Schema({
  user: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'User',
    required: true,
    unique: true
  },
  items: [cartItemSchema],
  totalItems: {
    type: Number,
    default: 0,
    min: [0, 'Total items cannot be negative']
  },
  totalPrice: {
    type: Number,
    default: 0,
    min: [0, 'Total price cannot be negative']
  },
  lastModified: {
    type: Date,
    default: Date.now
  }
}, {
  timestamps: true
});

// Indexes
cartSchema.index({ user: 1 });
cartSchema.index({ 'items.product': 1 });

// Update cart totals before saving
cartSchema.pre('save', function(next) {
  this.totalItems = this.items.reduce((total, item) => total + item.quantity, 0);
  this.totalPrice = this.items.reduce((total, item) => total + (item.price * item.quantity), 0);
  this.lastModified = new Date();
  next();
});

// Method to add item to cart
cartSchema.methods.addItem = async function(productId, quantity = 1, price) {
  const existingItemIndex = this.items.findIndex(
    item => item.product.toString() === productId.toString()
  );
  
  if (existingItemIndex > -1) {
    // Update existing item
    this.items[existingItemIndex].quantity += quantity;
    this.items[existingItemIndex].price = price; // Update price in case it changed
  } else {
    // Add new item
    this.items.push({
      product: productId,
      quantity,
      price
    });
  }
  
  return this.save();
};

// Method to update item quantity
cartSchema.methods.updateItemQuantity = async function(productId, quantity) {
  const itemIndex = this.items.findIndex(
    item => item.product.toString() === productId.toString()
  );
  
  if (itemIndex === -1) {
    throw new Error('Item not found in cart');
  }
  
  if (quantity <= 0) {
    // Remove item if quantity is 0 or negative
    this.items.splice(itemIndex, 1);
  } else {
    this.items[itemIndex].quantity = quantity;
  }
  
  return this.save();
};

// Method to remove item from cart
cartSchema.methods.removeItem = async function(productId) {
  this.items = this.items.filter(
    item => item.product.toString() !== productId.toString()
  );
  
  return this.save();
};

// Method to clear cart
cartSchema.methods.clearCart = async function() {
  this.items = [];
  return this.save();
};

// Method to get cart summary
cartSchema.methods.getCartSummary = function() {
  const itemsPrice = this.totalPrice;
  const taxRate = 0.18; // 18% tax
  const taxPrice = Math.round(itemsPrice * taxRate * 100) / 100;
  const shippingPrice = itemsPrice > 500 ? 0 : 50; // Free shipping above 500
  const totalPrice = itemsPrice + taxPrice + shippingPrice;
  
  return {
    itemsCount: this.totalItems,
    itemsPrice: Math.round(itemsPrice * 100) / 100,
    taxPrice,
    shippingPrice,
    totalPrice: Math.round(totalPrice * 100) / 100,
    freeShippingEligible: itemsPrice > 500,
    amountForFreeShipping: itemsPrice > 500 ? 0 : Math.max(0, 500 - itemsPrice)
  };
};

// Static method to get or create cart for user
cartSchema.statics.getOrCreateCart = async function(userId) {
  let cart = await this.findOne({ user: userId }).populate('items.product');
  
  if (!cart) {
    cart = new this({ user: userId, items: [] });
    await cart.save();
  }
  
  return cart;
};

// Static method to merge guest cart with user cart
cartSchema.statics.mergeGuestCart = async function(userId, guestCartItems) {
  const userCart = await this.getOrCreateCart(userId);
  
  for (const guestItem of guestCartItems) {
    await userCart.addItem(
      guestItem.product,
      guestItem.quantity,
      guestItem.price
    );
  }
  
  return userCart;
};

// Virtual for cart age in hours
cartSchema.virtual('ageInHours').get(function() {
  const now = new Date();
  const lastModified = this.lastModified || this.createdAt;
  const diffTime = Math.abs(now - lastModified);
  return Math.floor(diffTime / (1000 * 60 * 60));
});

// Method to check if cart is abandoned (not modified for more than 24 hours)
cartSchema.virtual('isAbandoned').get(function() {
  return this.ageInHours > 24 && this.totalItems > 0;
});

// Ensure virtuals are included in JSON output
cartSchema.set('toJSON', { virtuals: true });
cartSchema.set('toObject', { virtuals: true });

module.exports = mongoose.model('Cart', cartSchema);
