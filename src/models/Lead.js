import mongoose from 'mongoose';

export const LEAD_KINDS = ['enquiry', 'viewing', 'whatsapp', 'call', 'signup', 'manual'];
export const LEAD_STATUS = ['new', 'contacted', 'visit', 'negotiation', 'won', 'lost'];

const leadSchema = new mongoose.Schema(
  {
    kind: { type: String, enum: LEAD_KINDS, required: true, index: true },
    name: { type: String, default: '' },
    phone: { type: String, default: '' },
    email: { type: String, default: '' },
    message: { type: String, default: '' },
    property: { type: mongoose.Schema.Types.ObjectId, ref: 'Property' },
    propertyTitle: String,
    propertyLoc: String,
    source: { type: String, default: 'Direct', index: true },
    utm: String,
    device: String,
    status: { type: String, enum: LEAD_STATUS, default: 'new', index: true },
    agent: { type: String, default: '' },
    notes: [{ text: String, at: { type: Date, default: Date.now }, by: String }],
    history: [{ text: String, at: { type: Date, default: Date.now } }],
    sample: { type: Boolean, default: false },
  },
  { timestamps: true },
);

export default mongoose.model('Lead', leadSchema);
