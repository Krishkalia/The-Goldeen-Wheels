const Team = require('../models/Team');
const ErrorResponse = require('../utils/errorResponse');
const asyncHandler = require('../middleware/async');

// @desc    Get all team members
// @route   GET /api/team
// @access  Public
exports.getTeam = asyncHandler(async (req, res, next) => {
  const team = await Team.find({ status: 'Active' }).sort('order');
  res.status(200).json({ success: true, data: team });
});

// @desc    Get all team members (Admin)
// @route   GET /api/team/admin
// @access  Private/Admin
exports.getAdminTeam = asyncHandler(async (req, res, next) => {
  const team = await Team.find().sort('order');
  res.status(200).json({ success: true, data: team });
});

// @desc    Create team member
// @route   POST /api/team
// @access  Private/Admin
exports.createMember = asyncHandler(async (req, res, next) => {
  const member = await Team.create(req.body);
  res.status(201).json({ success: true, data: member });
});

// @desc    Update team member
// @route   PUT /api/team/:id
// @access  Private/Admin
exports.updateMember = asyncHandler(async (req, res, next) => {
  let member = await Team.findById(req.params.id);

  if (!member) {
    return next(new ErrorResponse(`Member not found with id of ${req.params.id}`, 404));
  }

  member = await Team.findByIdAndUpdate(req.params.id, req.body, {
    new: true,
    runValidators: true
  });

  res.status(200).json({ success: true, data: member });
});

// @desc    Delete team member
// @route   DELETE /api/team/:id
// @access  Private/Admin
exports.deleteMember = asyncHandler(async (req, res, next) => {
  const member = await Team.findById(req.params.id);

  if (!member) {
    return next(new ErrorResponse(`Member not found with id of ${req.params.id}`, 404));
  }

  await member.deleteOne();

  res.status(200).json({ success: true, data: {} });
});
