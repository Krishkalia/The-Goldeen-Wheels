const express = require('express');
const {
  submitInquiry,
  getInquiries,
  updateInquiry,
  deleteInquiry
} = require('../controllers/inquiryController');
const { protect, authorize } = require('../middleware/auth');

const router = express.Router();

router
  .route('/')
  .post(submitInquiry)
  .get(protect, authorize('admin', 'manager'), getInquiries);

router
  .route('/:id')
  .put(protect, authorize('admin', 'manager'), updateInquiry)
  .delete(protect, authorize('admin'), deleteInquiry);

module.exports = router;
