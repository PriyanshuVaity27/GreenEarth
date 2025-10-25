const mongoose = require('mongoose');
const CoworkingProjectSchema = new mongoose.Schema({
  coworking_space_name: { type: String, required: true },
  grade: { type: String }, developer_owner: { type: String }, status: { type: String },
  contact_no: { type: String }, alternate_no: { type: String }, email: { type: String },
  city: { type: String, required: true }, location: { type: String }, google_location: { type: String },
  no_of_seats: { type: Number },
  availability_of_seats: { type: Number },
  per_open_desk_cost: { type: Number },
  dedicated_desk_cost: { type: Number },
  setup_fees: { type: Number },
  amenities: { type: String }, remark: { type: String },
  createdBy: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true }
}, { timestamps: true });
module.exports = mongoose.model('CoworkingProject', CoworkingProjectSchema);