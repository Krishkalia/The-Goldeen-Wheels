const express = require('express');
const {
  getGallery,
  addGalleryItem,
  updateGalleryItem,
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
  .put(protect, authorize('admin', 'manager'), updateGalleryItem)
  .delete(protect, authorize('admin'), deleteGalleryItem);

module.exports = router;
