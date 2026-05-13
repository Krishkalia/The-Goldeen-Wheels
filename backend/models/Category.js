const mongoose = require('mongoose');

const CategorySchema = new mongoose.Schema({
  name: {
    type: String,
    required: [true, 'Please add a category name'],
    unique: true,
    trim: true
  },
  slug: {
    type: String,
    unique: true
  },
  description: String,
  icon: String, // Cloudinary image URL
  image: String, // Category banner image
  order: {
    type: Number,
    default: 0
  },
  status: {
    type: String,
    enum: ['Active', 'Inactive'],
    default: 'Active'
  },
  createdAt: {
    type: Date,
    default: Date.now
  }
});

// Create category slug from the name
CategorySchema.pre('save', function() {
  this.slug = this.name
    .toLowerCase()
    .split(' ')
    .join('-');
});

module.exports = mongoose.model('Category', CategorySchema);
