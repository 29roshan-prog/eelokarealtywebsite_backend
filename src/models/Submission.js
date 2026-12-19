import mongoose from 'mongoose';

const submissionSchema = new mongoose.Schema(
  {
    ref: { type: String, unique: true, index: true },
    purpose: { type: String, enum: ['sale', 'rent'], required: true },
    category: String,
    ptype: { type: String, required: true },
    city: { type: String, default: 'Bangalore' },
    locality: { type: String, required: true, trim: true },
    project: String,
    address: String,
    pincode: String,
    beds: String,
    baths: String,
    area: { type: Number, required: true },
    furnish: String,
    floor: String,
    availability: String,
    price: { type: Number, required: true },
    maintenance: Number,
    negotiable: Boolean,
    availableFrom: String,
    desc: { type: String, required: true },
    amenities: [String],
    specs: { type: mongoose.Schema.Types.Mixed, default: {} }, // type-specific details: facing, approval, khata, plot size …
    photos: [String],
    contact: {
      name: { type: String, required: true },
      phone: { type: String, required: true },
      email: String,
      role: String,
    },
    source: { channel: String, utm: String, referrer: String, device: String },
    status: { type: String, enum: ['pending', 'changes', 'approved', 'rejected'], default: 'pending', index: true },
    checks: { identity: Boolean, docs: Boolean, price: Boolean, photos: Boolean },
    history: [{ at: { type: Date, default: Date.now }, text: String, by: String }],
    property: { type: mongoose.Schema.Types.ObjectId, ref: 'Property' },
    sample: { type: Boolean, default: false },
  },
  { timestamps: true },
);

export default mongoose.model('Submission', submissionSchema);
