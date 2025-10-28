const mongoose = require('mongoose');

const orderItemSchema = new mongoose.Schema({
  product: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'Product',
    required: true
  },
  name: {
    type: String,
    required: true
  },
  image: {
    type: String,
    required: true
  },
  price: {
    type: Number,
    required: true,
    min: [0, 'Price cannot be negative']
  },
  quantity: {
    type: Number,
    required: true,
    min: [1, 'Quantity must be at least 1']
  }
});

const shippingAddressSchema = new mongoose.Schema({
  name: {
    type: String,
    required: true
  },
  phone: {
    type: String,
    required: true
  },
  address: {
    type: String,
    required: true
  },
  city: {
    type: String,
    required: true
  },
  state: {
    type: String,
    required: true
  },
  country: {
    type: String,
    required: true
  },
  zipCode: {
    type: String,
    required: true
  }
});

const paymentInfoSchema = new mongoose.Schema({
  id: {
    type: String,
    default: function() {
      return `payment_${Date.now()}_${Math.random().toString(36).substr(2, 9)}`;
    }
  },
  status: {
    type: String,
    required: true
  },
  method: {
    type: String,
    required: true,
    enum: ['card', 'paypal', 'stripe', 'razorpay', 'cod', 'upi']
  },
  paidAt: {
    type: Date
  }
});

const orderSchema = new mongoose.Schema({
  orderItems: [orderItemSchema],
  user: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'User',
    required: true
  },
  shippingAddress: {
    type: shippingAddressSchema,
    required: true
  },
  paymentInfo: {
    type: paymentInfoSchema,
    required: true
  },
  itemsPrice: {
    type: Number,
    required: true,
    min: [0, 'Items price cannot be negative']
  },
  taxPrice: {
    type: Number,
    required: true,
    default: 0,
    min: [0, 'Tax price cannot be negative']
  },
  shippingPrice: {
    type: Number,
    required: true,
    default: 0,
    min: [0, 'Shipping price cannot be negative']
  },
  totalPrice: {
    type: Number,
    required: true,
    min: [0, 'Total price cannot be negative']
  },
  orderStatus: {
    type: String,
    required: true,
    default: 'Processing',
    enum: [
      'Processing',
      'Confirmed',
      'Shipped',
      'Out for Delivery',
      'Delivered',
      'Cancelled',
      'Refunded',
      'Return Requested',
      'Returned'
    ]
  },
  orderNotes: {
    type: String,
    maxlength: [500, 'Order notes cannot exceed 500 characters']
  },
  trackingInfo: {
    trackingNumber: String,
    carrier: String,
    trackingUrl: String
  },
  statusHistory: [{
    status: {
      type: String,
      required: true
    },
    timestamp: {
      type: Date,
      default: Date.now
    },
    note: String,
    updatedBy: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'User'
    }
  }],
  deliveredAt: Date,
  shippedAt: Date,
  cancelledAt: Date,
  refundedAt: Date,
  returnRequestedAt: Date,
  returnedAt: Date,
  estimatedDelivery: Date,
  discount: {
    amount: {
      type: Number,
      default: 0,
      min: [0, 'Discount amount cannot be negative']
    },
    couponCode: String,
    type: {
      type: String,
      enum: ['percentage', 'fixed'],
      default: 'fixed'
    }
  },
  invoice: {
    invoiceNumber: String,
    invoiceUrl: String,
    generatedAt: Date
  }
}, {
  timestamps: true
});

// Indexes for better query performance
orderSchema.index({ user: 1 });
orderSchema.index({ orderStatus: 1 });
orderSchema.index({ createdAt: -1 });
orderSchema.index({ 'paymentInfo.status': 1 });

// Generate order number before saving
orderSchema.pre('save', function(next) {
  if (this.isNew) {
    const timestamp = Date.now().toString();
    const random = Math.floor(Math.random() * 1000).toString().padStart(3, '0');
    this.orderNumber = `ORD-${timestamp.slice(-8)}-${random}`;
    
    // Add initial status to history
    this.statusHistory.push({
      status: this.orderStatus,
      timestamp: new Date(),
      note: 'Order created'
    });
  }
  next();
});

// Method to update order status
orderSchema.methods.updateStatus = function(newStatus, note = '', updatedBy = null) {
  const previousStatus = this.orderStatus;
  this.orderStatus = newStatus;
  
  // Add to status history
  this.statusHistory.push({
    status: newStatus,
    timestamp: new Date(),
    note: note || `Status changed from ${previousStatus} to ${newStatus}`,
    updatedBy
  });
  
  // Update specific timestamps based on status
  const now = new Date();
  switch (newStatus) {
    case 'Shipped':
      this.shippedAt = now;
      break;
    case 'Delivered':
      this.deliveredAt = now;
      break;
    case 'Cancelled':
      this.cancelledAt = now;
      break;
    case 'Refunded':
      this.refundedAt = now;
      break;
    case 'Return Requested':
      this.returnRequestedAt = now;
      break;
    case 'Returned':
      this.returnedAt = now;
      break;
  }
  
  return this.save();
};

// Method to calculate order summary
orderSchema.methods.calculateOrderSummary = function() {
  const itemsPrice = this.orderItems.reduce((total, item) => {
    return total + (item.price * item.quantity);
  }, 0);
  
  const taxRate = 0.18; // 18% tax
  const taxPrice = Math.round(itemsPrice * taxRate * 100) / 100;
  
  const shippingPrice = itemsPrice > 500 ? 0 : 50; // Free shipping above 500
  
  const discountAmount = this.discount.amount || 0;
  
  const totalPrice = itemsPrice + taxPrice + shippingPrice - discountAmount;
  
  return {
    itemsPrice: Math.round(itemsPrice * 100) / 100,
    taxPrice: Math.round(taxPrice * 100) / 100,
    shippingPrice,
    discountAmount,
    totalPrice: Math.round(totalPrice * 100) / 100
  };
};

// Virtual for order number
orderSchema.virtual('orderNumber').get(function() {
  if (!this._orderNumber) {
    const timestamp = this.createdAt ? this.createdAt.getTime().toString() : Date.now().toString();
    const random = Math.floor(Math.random() * 1000).toString().padStart(3, '0');
    this._orderNumber = `ORD-${timestamp.slice(-8)}-${random}`;
  }
  return this._orderNumber;
});

// Virtual for days since order
orderSchema.virtual('daysSinceOrder').get(function() {
  const now = new Date();
  const orderDate = this.createdAt;
  const diffTime = Math.abs(now - orderDate);
  return Math.ceil(diffTime / (1000 * 60 * 60 * 24));
});

// Static method to get order statistics
orderSchema.statics.getOrderStats = async function(userId = null) {
  const matchStage = userId ? { user: mongoose.Types.ObjectId(userId) } : {};
  
  const stats = await this.aggregate([
    { $match: matchStage },
    {
      $group: {
        _id: '$orderStatus',
        count: { $sum: 1 },
        totalAmount: { $sum: '$totalPrice' }
      }
    }
  ]);
  
  return stats;
};

// Ensure virtuals are included in JSON output
orderSchema.set('toJSON', { virtuals: true });
orderSchema.set('toObject', { virtuals: true });

module.exports = mongoose.model('Order', orderSchema);
