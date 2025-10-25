const mongoose = require('mongoose');

const PendingActionSchema = new mongoose.Schema({
  // The type of entity being acted upon
  related_to: {
    type: String,
    enum: [
      'Lead', 'ClientContact', 'DeveloperContact', 'IndividualOwner', 'BrokerContact', 'OtherContact',
      'CorporateDeveloper', 'CoworkingDeveloper', 'WarehouseDeveloper', 'MallDeveloper',
      'CorporateProject', 'CoworkingProject', 'WarehouseProject', 'MallProject',
      'CorporateBuilding', 'ManagedOffice', 'WarehouseInventory', 'RetailMall', 'Land'
    ],
    required: true,
  },
  // Reference to the specific entity document (null if action_type is 'Create')
  entity_id: {
    type: mongoose.Schema.Types.ObjectId,
    required: function() { return this.action_type !== 'Create'; },
  },
  action_type: {
    type: String,
    enum: ['Update', 'Delete', 'Create'], // Create is optional but can be used for logging
    required: true,
  },
  // Data requested for update (JSON string or object)
  requested_data: {
    type: mongoose.Schema.Types.Mixed, // Stores the requested changes
    required: function() { return this.action_type === 'Update'; },
  },
  due_date: { type: Date },
  status: {
    type: String,
    enum: ['Pending', 'Approved', 'Rejected', 'Completed'],
    default: 'Pending',
  },
  assigned_to: { // Who is the action assigned to (i.e., the Admin for review)
    type: mongoose.Schema.Types.ObjectId,
    ref: 'User',
  },
  remark: { type: String },
  // RBAC Field: Who submitted this action request
  createdBy: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'User',
    required: true,
  }
}, { timestamps: true });

module.exports = mongoose.model('PendingAction', PendingActionSchema);