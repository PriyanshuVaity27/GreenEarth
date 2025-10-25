const mongoose = require('mongoose');
const WarehouseInventorySchema = new mongoose.Schema({
  name: { type: String, required: true }, grade: { type: String }, owner_name: { type: String },
  status: { type: String }, contact_no: { type: String }, alt_no: { type: String },
  email: { type: String }, city: { type: String, required: true }, location: { type: String },
  google_location: { type: String }, saleable_area: { type: Number }, carpet_area: { type: Number },
  floor: { type: String },
  flooring_size: { type: Number }, // Specific field
  side_height: { type: Number }, // Specific field
  center_height: { type: Number }, // Specific field
  canopy: { type: Boolean }, // Specific field
  fire_sprinkler: { type: Boolean }, // Specific field
  terrace: { type: Boolean }, types: { type: String }, specification: { type: String },
  rent_per_sqft: { type: Number }, cam_per_sqft: { type: Number },
  agreement_period: { type: String }, lockin_period: { type: String }, no_of_cars: { type: Number },
  createdBy: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true }
}, { timestamps: true });
module.exports = mongoose.model('WarehouseInventory', WarehouseInventorySchema);