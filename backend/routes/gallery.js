const express = require('express');
const {
  getGallery,
  addGalleryItem,
  deleteGalleryItem
} = require('../controllers/galleryController');
const { protect, authorize } = require('../middleware/auth');

const router = express.Router();

router
  .route('/')
  .get(getGallery)
  .post(protect, authorize('admin', 'manager'), addGalleryItem);

router
  .route('/:id')
  .delete(protect, authorize('admin'), deleteGalleryItem);

module.exports = router;
