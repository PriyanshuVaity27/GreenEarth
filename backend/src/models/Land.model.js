const mongoose = require('mongoose');

const LandSchema = new mongoose.Schema({
  land_parcel_name: { type: String, required: true },
  zone: { type: String },
  city: { type: String, required: true },
  location: { type: String },
  area: { type: Number }, // Area in appropriate units
  title: { type: String },
  road_width: { type: Number },
  google_location: { type: String }, // URL or coordinates
  connectivity: { type: String },
  advantages: { type: String },
  // File uploads will be stored as an array of file paths or URLs
  file_uploads: [
    {
      file_type: { type: String, enum: ['Property Card', 'Google Location Mapping', 'Plot Layout', 'DP Remark', 'Survey Title', 'IOD', 'NOC'] },
      url: { type: String }
    }
  ],
  createdBy: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'User',
    required: true,
  }
}, { timestamps: true });

module.exports = mongoose.model('Land', LandSchema);