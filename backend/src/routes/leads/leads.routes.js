// src/routes/leads/leads.routes.js
const express = require('express');
const { getLeads, createLead, updateLead, deleteLead } = require('../../controllers/leads/leads.controller');
const { protect } = require('../../middlewares/auth.middleware');

const router = express.Router();

// All lead routes require authentication
router.use(protect); 

// Base CRUD Routes
router.route('/')
  .get(getLeads)   // Read (with visibility filter)
  .post(createLead); // Create (Employee can do this directly)

router.route('/:id')
  .put(updateLead)   // Update (Admin direct, Employee via Pending)
  .delete(deleteLead); // Delete (Admin direct, Employee via Pending)

module.exports = router;