const express = require('express');
const {
  uploadImage,
  uploadMultiple,
  uploadPdf,
  uploadGallery,
  uploadEventImages,
  deleteFile
} = require('../controllers/uploadController');
const { protect } = require('../middleware/auth');
const upload = require('../middleware/upload');

const router = express.Router();

router.post('/image', protect, upload.single('image'), uploadImage);
router.post('/multiple', protect, upload.array('images', 5), uploadMultiple);
router.post('/event', protect, upload.array('images', 10), uploadEventImages);
router.post('/pdf', protect, upload.single('pdf'), uploadPdf);
router.post('/gallery', protect, upload.single('gallery'), uploadGallery);
router.delete('/:publicId', protect, deleteFile);

module.exports = router;
