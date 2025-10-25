// src/routes/pendingActions.routes.js
const express = require('express');
const { getPendingActions, approveAction, rejectAction } = require('../controllers/pendingActions.controller');
const { protect } = require('../middlewares/auth.middleware');
const { authorizeRole } = require('../middlewares/role.middleware');

const router = express.Router();

// Apply Authentication and Admin Role Check to all routes
router.use(protect, authorizeRole('admin')); 

router.route('/')
  .get(getPendingActions);

router.post('/:id/approve', approveAction);
router.post('/:id/reject', rejectAction);

module.exports = router;