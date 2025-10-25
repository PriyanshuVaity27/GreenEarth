const mongoose = require('mongoose');

const LeadSchema = new mongoose.Schema({
  inquiry_no: { type: Number, unique: true }, // Auto-increment handled in service layer
  inquiry_date: { type: Date, required: true },
  client_company: { type: String },
  contact_person: { type: String },
  contact_no: { type: String },
  email: { type: String },
  designation: { type: String },
  department: { type: String },
  types_of_spaces: { type: String },
  space_requirement: { type: String },
  transaction_type: { type: String },
  budget: { type: Number },
  city: { type: String },
  location_preference: { type: String },
  first_contact_date: { type: Date },
  last_contact_date: { type: Date },
  lead_managed_by: { type: String },
  action_date: { type: Date },
  status: { type: String, default: 'New' },
  next_action_plan: { type: String },
  options_shared: { type: String },
  remark: { type: String },
  // RBAC Field: Who created this entry
  createdBy: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'User',
    required: true,
  }
}, { timestamps: true });

// Pre-save hook for auto-incrementing inquiry_no (requires a counter collection for production use, but kept simple here)
LeadSchema.pre('save', async function (next) {
    if (this.isNew && !this.inquiry_no) {
        // NOTE: In a production MongoDB, a dedicated auto-increment mechanism (like a counter collection) is safer.
        // For now, we'll use a simple count (which can fail in high-concurrency environments).
        const count = await this.constructor.countDocuments();
        this.inquiry_no = count + 1;
    }
    next();
});

module.exports = mongoose.model('Lead', LeadSchema);