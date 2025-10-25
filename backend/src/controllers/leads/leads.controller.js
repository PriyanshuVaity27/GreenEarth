// src/controllers/leads/leads.controller.js
const leadsService = require('../../services/leads.service');
const responseHandler = require('../../utils/responseHandler'); // Placeholder for response utility

// @route GET /api/leads
// @desc Get all leads visible to the user (Admin: all, Employee: self + Admin)
// @access Private
const getLeads = async (req, res) => {
  try {
    const leads = await leadsService.getLeads(req.user);
    responseHandler.success(res, leads);
  } catch (error) {
    responseHandler.error(res, error.message);
  }
};

// @route POST /api/leads
// @desc Create a new lead (Employee/Admin can create)
// @access Private
const createLead = async (req, res) => {
  try {
    const lead = await leadsService.createLead(req.body, req.user._id);
    responseHandler.success(res, lead, 201, 'Lead created successfully.');
  } catch (error) {
    responseHandler.error(res, error.message);
  }
};

// @route PUT /api/leads/:id
// @desc Update a lead (Admin: direct update, Employee: submit to Pending Actions)
// @access Private
const updateLead = async (req, res) => {
  const { id } = req.params;
  const updateData = req.body;

  try {
    if (req.user.role === 'admin') {
      // Admin performs direct update
      const updatedLead = await leadsService.adminUpdateLead(id, updateData);
      return responseHandler.success(res, updatedLead, 200, 'Lead updated successfully (Admin).');
    } else {
      // Employee submits to Pending Actions
      const pendingAction = await leadsService.employeeRequestUpdate(id, updateData, req.user._id, 'Lead');
      return responseHandler.success(res, pendingAction, 202, 'Update request submitted for Admin approval.');
    }
  } catch (error) {
    responseHandler.error(res, error.message, error.statusCode || 500);
  }
};

// @route DELETE /api/leads/:id
// @desc Delete a lead (Admin: direct delete, Employee: submit to Pending Actions)
// @access Private
const deleteLead = async (req, res) => {
  const { id } = req.params;

  try {
    if (req.user.role === 'admin') {
      // Admin performs direct delete
      await leadsService.adminDeleteLead(id);
      return responseHandler.success(res, null, 200, 'Lead deleted successfully (Admin).');
    } else {
      // Employee submits to Pending Actions
      const pendingAction = await leadsService.employeeRequestDelete(id, req.user._id, 'Lead');
      return responseHandler.success(res, pendingAction, 202, 'Delete request submitted for Admin approval.');
    }
  } catch (error) {
    responseHandler.error(res, error.message, error.statusCode || 500);
  }
};

module.exports = {
  getLeads,
  createLead,
  updateLead,
  deleteLead,
};