import mongoose from 'mongoose';

const reportSchema = new mongoose.Schema(
  {
    property: { type: mongoose.Schema.Types.ObjectId, ref: 'Property', required: true },
    propertyTitle: String,
    reason: { type: String, required: true },
    details: String,
    resolved: { type: Boolean, default: false },
  },
  { timestamps: true },
);

export default mongoose.model('Report', reportSchema);
