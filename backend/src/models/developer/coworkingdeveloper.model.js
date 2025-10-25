const mongoose = require('mongoose');
const CoworkingDeveloperSchema = new mongoose.Schema({
  name: { type: String, required: true, unique: true }, grade: { type: String },
  common_contact: { type: String }, email_id: { type: String }, website_link: { type: String },
  linkedin: { type: String }, head_office_city: { type: String }, presence_city: { type: String },
  no_of_coworking_spaces: { type: Number },
  link_to_list_of_coworking_spaces: { type: String },
  link_to_list_of_contact_list: { type: String },
  createdBy: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true }
}, { timestamps: true });
module.exports = mongoose.model('CoworkingDeveloper', CoworkingDeveloperSchema);