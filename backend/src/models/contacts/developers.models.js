// Schema is identical to ClientContact for fields, but model name is unique
const mongoose = require('mongoose');
const DeveloperContactSchema = new mongoose.Schema({ /* ... common fields ... */
  first_name: { type: String, required: true }, last_name: { type: String, required: true },
  designation: { type: String }, department: { type: String }, contact_no: { type: String },
  alternate_contact: { type: String }, // Note: Uses 'alternate_contact' instead of 'alternate_no'
  email: { type: String, unique: true, sparse: true }, linkedin: { type: String },
  company_name: { type: String }, industry: { type: String }, city: { type: String },
  location: { type: String },
  createdBy: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true }
}, { timestamps: true });
module.exports = mongoose.model('DeveloperContact', DeveloperContactSchema);