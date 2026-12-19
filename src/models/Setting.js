import mongoose from 'mongoose';

const settingSchema = new mongoose.Schema(
  {
    key: { type: String, default: 'main', unique: true },
    whatsapp: String,
    agents: [String],
    notifyLister: { type: Boolean, default: true },
    starterVersion: { type: Number, default: 0 }, // which batches of starter listings were added
  },
  { timestamps: true },
);

export default mongoose.model('Setting', settingSchema);
