const mongoose = require('mongoose');

const ProductSchema = new mongoose.Schema({
  name: {
    type: String,
    required: [true, 'Please add a product name'],
    trim: true
  },
  category: {
    type: String,
    required: [true, 'Please add a category']
  },
  subcategory: {
    type: String,
    trim: true
  },
  description: {
    type: String,
    required: [true, 'Please add a description']
  },
  price: {
    type: Number,
    required: [true, 'Please add a price']
  },
  priceRange: {
    min: Number,
    max: Number
  },
  images: [
    {
      publicId: String,
      url: String,
      alt: String,
      isPrimary: {
        type: Boolean,
        default: false
      }
    }
  ],
  specifications: {
    hp: String,
    liftCapacity: String,
    engineType: String,
    transmission: String,
    wheelDrive: String,
    fuelTankCapacity: String,
    customFields: [
      {
        label: String,
        value: String
      }
    ]
  },
  brochure: {
    publicId: String,
    url: String,
    fileName: String
  },
  inStock: {
    type: Boolean,
    default: true
  },
  stock: {
    type: Number,
    default: 0
  },
  status: {
    type: String,
    enum: ['Active', 'Inactive'],
    default: 'Active'
  },
  isFeatured: {
    type: Boolean,
    default: false
  },
  onSale: {
    type: Boolean,
    default: false
  },
  discount: {
    type: Number,
    default: 0
  },
  features: [String],
  adminReviews: [
    {
      reviewerName: String,
      comment: String,
      rating: {
        type: Number,
        min: 1,
        max: 5
      },
      date: {
        type: Date,
        default: Date.now
      }
    }
  ],
  createdAt: {
    type: Date,
    default: Date.now
  },
  updatedAt: {
    type: Date,
    default: Date.now
  }
});

// Update the updatedAt field on save
ProductSchema.pre('save', function() {
  this.updatedAt = Date.now();
});

module.exports = mongoose.model('Product', ProductSchema);
