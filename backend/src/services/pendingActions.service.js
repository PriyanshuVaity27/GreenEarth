// src/services/pendingActions.service.js
const PendingAction = require('../models/PendingAction.model');
const Lead = require('../models/Lead.model');
const responseHandler = require('../utils/responseHandler');

/**
 * Service to fetch all pending actions assigned to the Admin.
 * @param {Object} user - The authenticated user object (must be Admin).
 */
const getPendingActions = async (user) => {
  if (user.role !== 'admin') {
    throw { message: 'Access denied. Only Admins can view the Pending Actions queue.', statusCode: 403 };
  }
  
  // Find all pending actions where the status is 'Pending'
  const pendingActions = await PendingAction.find({ status: 'Pending' })
    .populate('createdBy', 'username role') // Show who requested the change
    .sort({ createdAt: 1 });

  return pendingActions;
};


/**
 * Service to execute the requested action (Approve).
 * @param {string} actionId - ID of the PendingAction document.
 * @param {string} adminId - ID of the Admin performing the approval.
 */
const approveAction = async (actionId, adminId) => {
  const pendingAction = await PendingAction.findById(actionId);

  if (!pendingAction) {
    throw { message: 'Pending action not found.', statusCode: 404 };
  }
  if (pendingAction.status !== 'Pending') {
    throw { message: `Action already ${pendingAction.status.toLowerCase()}.`, statusCode: 400 };
  }

  let executionResult = null;

  // --- Execution Logic based on entity and action_type ---
  
  if (pendingAction.related_to === 'Lead') {
    if (pendingAction.action_type === 'Update') {
      // Execute the update on the Lead model
      executionResult = await Lead.findByIdAndUpdate(
        pendingAction.entity_id, 
        pendingAction.requested_data, 
        { new: true, runValidators: true }
      );
      if (!executionResult) {
         throw { message: 'Target Lead not found during update execution.', statusCode: 404 };
      }

    } else if (pendingAction.action_type === 'Delete') {
      // Execute the deletion on the Lead model
      executionResult = await Lead.findByIdAndDelete(pendingAction.entity_id);
      if (!executionResult) {
         throw { message: 'Target Lead not found during delete execution.', statusCode: 404 };
      }
    }
    // Add logic for other entities (Contact, Project, etc.) here later
  } 
  
  // --- Finalize Pending Action status ---
  
  if (executionResult || pendingAction.action_type === 'Delete') {
    // Mark the pending action as Approved
    pendingAction.status = 'Approved';
    pendingAction.reviewed_by = adminId;
    pendingAction.reviewed_at = Date.now();
    await pendingAction.save();
    
    return { message: `${pendingAction.action_type} action for Lead ID ${pendingAction.entity_id} approved and executed.`, updatedAction: pendingAction };
  } else {
    throw { message: `Execution failed for unknown reason.`, statusCode: 500 };
  }
};


/**
 * Service to reject the requested action.
 */
const rejectAction = async (actionId, adminId, rejectionReason) => {
  const pendingAction = await PendingAction.findById(actionId);

  if (!pendingAction) {
    throw { message: 'Pending action not found.', statusCode: 404 };
  }
  if (pendingAction.status !== 'Pending') {
    throw { message: `Action already ${pendingAction.status.toLowerCase()}.`, statusCode: 400 };
  }

  // Mark the pending action as Rejected
  pendingAction.status = 'Rejected';
  pendingAction.reviewed_by = adminId;
  pendingAction.reviewed_at = Date.now();
  pendingAction.rejection_reason = rejectionReason;
  await pendingAction.save();

  return { message: 'Action rejected successfully.', updatedAction: pendingAction };
};


module.exports = {
  getPendingActions,
  approveAction,
  rejectAction
};