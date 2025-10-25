// src/services/leads.service.js
const Lead = require('../models/Lead.model');
const User = require('../models/User.model');
const PendingAction = require('../models/PendingAction.model'); // New Import

// Helper function to build the query filter (already defined)
const buildVisibilityFilter = async (user) => {
  // ... (implementation remains the same) ...
  if (user.role === 'admin') {
    return {};
  }
  const adminUser = await User.findOne({ role: 'admin' });
  const adminId = adminUser ? adminUser._id : null;

  return { 
    createdBy: { $in: [user._id, adminId].filter(id => id) }
  };
};


// Service to fetch leads (already defined)
const getLeads = async (user) => {
  const filter = await buildVisibilityFilter(user);
  const leads = await Lead.find(filter).sort({ createdAt: -1 }).populate('createdBy', 'username');
  return leads;
};

// Service to create a new lead (already defined)
const createLead = async (leadData, userId) => {
  const lead = await Lead.create({
    ...leadData,
    createdBy: userId,
  });
  return lead;
};


// --- Admin Direct Actions ---

const adminUpdateLead = async (leadId, updateData) => {
  const updatedLead = await Lead.findByIdAndUpdate(leadId, updateData, { new: true, runValidators: true });
  if (!updatedLead) throw { message: 'Lead not found.', statusCode: 404 };
  return updatedLead;
};

const adminDeleteLead = async (leadId) => {
  const deletedLead = await Lead.findByIdAndDelete(leadId);
  if (!deletedLead) throw { message: 'Lead not found.', statusCode: 404 };
  return { id: leadId };
};


// --- Employee Pending Actions ---

const employeeRequestUpdate = async (leadId, requested_data, userId, related_to) => {
  const leadExists = await Lead.findById(leadId);
  if (!leadExists) throw { message: 'Target Lead not found.', statusCode: 404 };

  const pendingAction = await PendingAction.create({
    related_to: related_to, // e.g., 'Lead'
    entity_id: leadId,
    action_type: 'Update',
    requested_data: requested_data,
    assigned_to: (await User.findOne({ role: 'admin' }))._id,
    createdBy: userId,
    remark: `Employee ${userId} requested an update for ${related_to} ID ${leadId}.`,
  });
  return pendingAction;
};

const employeeRequestDelete = async (leadId, userId, related_to) => {
  const leadExists = await Lead.findById(leadId);
  if (!leadExists) throw { message: 'Target Lead not found.', statusCode: 404 };

  const pendingAction = await PendingAction.create({
    related_to: related_to, // e.g., 'Lead'
    entity_id: leadId,
    action_type: 'Delete',
    requested_data: null,
    assigned_to: (await User.findOne({ role: 'admin' }))._id,
    createdBy: userId,
    remark: `Employee ${userId} requested deletion for ${related_to} ID ${leadId}.`,
  });
  return pendingAction;
};


module.exports = { 
    getLeads, 
    createLead,
    adminUpdateLead,
    adminDeleteLead,
    employeeRequestUpdate,
    employeeRequestDelete,
};