const express = require('express');
const {
  getTeam,
  getAdminTeam,
  createMember,
  updateMember,
  deleteMember
} = require('../controllers/teamController');

const router = express.Router();

const { protect, authorize } = require('../middleware/auth');

router.get('/', getTeam);

// Admin routes
router.use(protect);
router.use(authorize('admin'));

router.get('/admin', getAdminTeam);
router.post('/', createMember);
router.route('/:id')
  .put(updateMember)
  .delete(deleteMember);

module.exports = router;
