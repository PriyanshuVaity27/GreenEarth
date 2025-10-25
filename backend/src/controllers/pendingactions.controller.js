// src/controllers/pendingActions.controller.js
const pendingActionsService = require('../services/pendingActions.service');
const responseHandler = require('../utils/responseHandler');

// @route GET /api/pending-actions
// @desc Get all pending actions (Admin only)
// @access Private (Admin only)
const getPendingActions = async (req, res) => {
  try {
    const actions = await pendingActionsService.getPendingActions(req.user);
    responseHandler.success(res, actions);
  } catch (error) {
    responseHandler.error(res, error.message, error.statusCode);
  }
};

// @route POST /api/pending-actions/:id/approve
// @desc Approve a pending action (Admin only)
// @access Private (Admin only)
const approveAction = async (req, res) => {
  try {
    if (req.user.role !== 'admin') {
      return responseHandler.error(res, 'Only Admin can approve actions.', 403);
    }
    const result = await pendingActionsService.approveAction(req.params.id, req.user._id);
    responseHandler.success(res, result.updatedAction, 200, result.message);
  } catch (error) {
    responseHandler.error(res, error.message, error.statusCode);
  }
};

// @route POST /api/pending-actions/:id/reject
// @desc Reject a pending action (Admin only)
// @access Private (Admin only)
const rejectAction = async (req, res) => {
  try {
    if (req.user.role !== 'admin') {
      return responseHandler.error(res, 'Only Admin can reject actions.', 403);
    }
    const { rejectionReason } = req.body;
    if (!rejectionReason) {
      return responseHandler.error(res, 'Rejection reason is required.', 400);
    }
    const result = await pendingActionsService.rejectAction(req.params.id, req.user._id, rejectionReason);
    responseHandler.success(res, result.updatedAction, 200, result.message);
  } catch (error) {
    responseHandler.error(res, error.message, error.statusCode);
  }
};

module.exports = {
  getPendingActions,
  approveAction,
  rejectAction
};