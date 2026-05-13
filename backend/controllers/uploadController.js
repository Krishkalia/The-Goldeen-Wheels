const path = require('path');
const fs = require('fs');
const cloudinary = require('../config/cloudinary');

// @desc    Upload gallery image to Cloudinary
// @route   POST /api/upload/gallery
// @access  Private/Admin
exports.uploadGallery = async (req, res, next) => {
  try {
    if (!req.file) {
      console.log('No file received in uploadGallery');
      return res.status(400).json({ success: false, error: 'Please upload a file' });
    }

    console.log('Attempting Cloudinary upload for:', req.file.path);

    // Upload to Cloudinary
    const result = await cloudinary.uploader.upload(req.file.path, {
      folder: 'golden_wheels_gallery',
      use_filename: true,
      unique_filename: true
    });

    console.log('Cloudinary upload success:', result.public_id);

    // Delete local file after Cloudinary upload
    if (fs.existsSync(req.file.path)) {
      fs.unlinkSync(req.file.path);
    }

    res.status(200).json({
      success: true,
      data: {
        publicId: result.public_id,
        url: result.secure_url
      }
    });
  } catch (err) {
    console.error('Detailed Cloudinary Upload Error:', err);
    res.status(500).json({ 
      success: false, 
      error: 'Cloudinary upload failed',
      details: err.message 
    });
  }
};

// @desc    Upload single image
// @route   POST /api/upload/image
// @access  Private/Admin
exports.uploadImage = async (req, res, next) => {
  try {
    if (!req.file) {
      return res.status(400).json({ success: false, error: 'Please upload a file' });
    }

    // Return the public URL for the frontend
    const url = `/uploads/${req.file.filename}`;

    res.status(200).json({
      success: true,
      data: {
        publicId: req.file.filename,
        url: url
      }
    });
  } catch (err) {
    console.error('Upload Controller Error:', err);
    res.status(400).json({ success: false, error: err.message || 'Upload failed' });
  }
};

// @desc    Upload multiple images
// @route   POST /api/upload/multiple
// @access  Private/Admin
exports.uploadMultiple = async (req, res, next) => {
  try {
    if (!req.files || req.files.length === 0) {
      return res.status(400).json({ success: false, error: 'Please upload files' });
    }

    const data = req.files.map(file => ({
      publicId: file.filename,
      url: `/uploads/${file.filename}`
    }));

    res.status(200).json({
      success: true,
      data
    });
  } catch (err) {
    next(err);
  }
};

// @desc    Upload PDF brochure
// @route   POST /api/upload/pdf
// @access  Private/Admin
exports.uploadPdf = async (req, res, next) => {
  try {
    if (!req.file) {
      return res.status(400).json({ success: false, error: 'Please upload a file' });
    }

    res.status(200).json({
      success: true,
      data: {
        publicId: req.file.filename,
        url: `/uploads/${req.file.filename}`,
        fileName: req.file.originalname
      }
    });
  } catch (err) {
    next(err);
  }
};

// @desc    Delete file from local storage
// @route   DELETE /api/upload/:publicId
// @access  Private/Admin
exports.deleteFile = async (req, res, next) => {
  try {
    const filePath = path.join(__dirname, '../../frontend/public/uploads', req.params.publicId);
    
    if (fs.existsSync(filePath)) {
      fs.unlinkSync(filePath);
    }

    res.status(200).json({ success: true, data: 'File deleted' });
  } catch (err) {
    next(err);
  }
};
