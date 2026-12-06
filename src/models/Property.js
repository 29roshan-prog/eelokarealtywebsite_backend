import mongoose from 'mongoose';

const propertySchema = new mongoose.Schema(
  {
    title: { type: String, required: true, trim: true, maxlength: 140 },
    locality: { type: String, trim: true, default: '' },
    city: { type: String, trim: true, default: 'Bangalore' },
    price: { type: Number, required: true, min: 0 }, // rupees; monthly rent when purpose = rent
    purpose: { type: String, enum: ['sale', 'rent'], required: true },
    type: { type: String, enum: ['Apartment', 'Villa', 'Office', 'Plot'], default: 'Apartment' },
    beds: { type: Number, default: 0 },
    baths: { type: Number, default: 1 },
    area: { type: Number, default: 0 }, // sq ft
    dev: { type: String, default: 'Private Owner' }, // builder or owner shown on site
    listedBy: { name: String, role: String, phone: String, email: String },
    badge: { type: String, default: 'Verified Listing' },
    badgeColor: { type: String, enum: ['green', 'gold', 'blue', 'orange', 'gray'], default: 'green' },
    images: [String],
    amenities: [String],
    desc: { type: String, default: '' },
    agent: { name: { type: String, default: 'Eeloka Team' }, company: { type: String, default: 'Eeloka Realty' } },
    location: { lat: Number, lng: Number },
    status: { type: String, enum: ['live', 'paused', 'sold'], default: 'live', index: true },
    featured: { type: Boolean, default: false },
    isNewLaunch: { type: Boolean, default: false },
    views: { type: Number, default: 0 },
    submission: { type: mongoose.Schema.Types.ObjectId, ref: 'Submission' },
    sample: { type: Boolean, default: false },
  },
  { timestamps: true },
);

propertySchema.virtual('loc').get(function loc() {
  return [this.locality, this.city].filter(Boolean).join(', ');
});
propertySchema.set('toJSON', { virtuals: true });

export default mongoose.model('Property', propertySchema);
