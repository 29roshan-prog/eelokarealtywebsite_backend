import mongoose from 'mongoose';

const settingSchema = new mongoose.Schema(
  {
    key: { type: String, default: 'main', unique: true },
    whatsapp: String,
    agents: [String],
    notifyLister: { type: Boolean, default: true },
  },
  { timestamps: true },
);

export default mongoose.model('Setting', settingSchema);
