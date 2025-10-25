const mongoose = require('mongoose');

const CorporateProjectSchema = new mongoose.Schema({
  corporate_building_name: { type: String, required: true },
  grade: { type: String },
  developer_owner: { type: String },
  status: { type: String },
  contact_no: { type: String },
  alternate_no: { type: String },
  email: { type: String },
  city: { type: String, required: true },
  location: { type: String },
  google_location: { type: String },
  no_of_floors: { type: Number },
  floor_plate_size: { type: Number },
  rent_per_sqft: { type: Number },
  cam_per_sqft: { type: Number },
  amenities: { type: String },
  remark: { type: String },
  createdBy: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'User',
    required: true,
  }
}, { timestamps: true });

module.exports = mongoose.model('CorporateProject', CorporateProjectSchema);