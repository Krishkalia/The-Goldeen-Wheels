const mongoose = require('mongoose');

const GallerySchema = new mongoose.Schema({
  title: {
    type: String,
    required: [true, 'Please add a title']
  },
  description: String,
  images: [
    {
      publicId: String,
      url: String,
      alt: String,
      category: {
        type: String,
        enum: ['Showroom', 'Field Work', 'Service', 'Team', 'Delivery'],
        default: 'Showroom'
      }
    }
  ],
  category: {
    type: String,
    enum: ['Tractors', 'Spare Parts', 'Field Work', 'Showroom', 'Service', 'Team', 'Delivery'],
    default: 'Showroom'
  },
  featured: {
    type: Boolean,
    default: false
  },
  createdAt: {
    type: Date,
    default: Date.now
  }
});

module.exports = mongoose.model('Gallery', GallerySchema);
