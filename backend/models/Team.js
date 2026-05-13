const mongoose = require('mongoose');

const teamSchema = new mongoose.Schema({
  name: {
    type: String,
    required: [true, 'Please add a name'],
    trim: true
  },
  role: {
    type: String,
    required: [true, 'Please add a role'],
    trim: true
  },
  description: {
    type: String,
    trim: true
  },
  image: {
    url: { type: String, required: true },
    public_id: { type: String }
  },
  type: {
    type: String,
    enum: ['Founder', 'Staff'],
    default: 'Staff'
  },
  order: {
    type: Number,
    default: 0
  },
  status: {
    type: String,
    enum: ['Active', 'Inactive'],
    default: 'Active'
  }
}, {
  timestamps: true
});

module.exports = mongoose.model('Team', teamSchema);
