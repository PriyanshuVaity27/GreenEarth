// src/services/leads.service.js
const Lead = require('../models/Lead.model');
const User = require('../models/User.model');

// Helper function to build the query filter based on user role
const buildVisibilityFilter = async (user) => {
  if (user.role === 'admin') {
    // Admin sees all entries
    return {}; 
  }

  // Employee sees only their own entries AND the Admin's entries
  const adminUser = await User.findOne({ role: 'admin' });
  const adminId = adminUser ? adminUser._id : null;

  return { 
    createdBy: { $in: [user._id, adminId].filter(id => id) }
  };
};


// Service to fetch leads with role-based filtering
const getLeads = async (user) => {
  const filter = await buildVisibilityFilter(user);
  
  // Find leads, sort by latest, and populate the createdBy user's username
  const leads = await Lead.find(filter)
    .sort({ createdAt: -1 })
    .populate('createdBy', 'username'); // Only get username

  return leads;
};


// Service to create a new lead
const createLead = async (leadData, userId) => {
  const lead = await Lead.create({
    ...leadData,
    createdBy: userId, // Set the creator's ID
  });
  return lead;
};

// ... (Other service functions like getLeadById, updateLead, deleteLead will be added) ...


module.exports = { 
    getLeads, 
    createLead,
    // ...
};