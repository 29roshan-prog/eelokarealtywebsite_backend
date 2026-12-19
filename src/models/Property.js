import mongoose from 'mongoose';

const propertySchema = new mongoose.Schema(
  {
    title: { type: String, required: true, trim: true, maxlength: 140 },
    locality: { type: String, trim: true, default: '' },
    city: { type: String, trim: true, default: 'Bangalore' },
    price: { type: Number, required: true, min: 0 }, // rupees; monthly rent when purpose = rent
    priceMax: { type: Number, default: 0 }, // top of the price range for projects (0 = single price)
    priceOnRequest: { type: Boolean, default: false }, // show "Price on request" instead of a number
    brochure: { type: String, default: '' }, // PDF link, e.g. /media/projects/…/brochure.pdf
    purpose: { type: String, enum: ['sale', 'rent'], required: true },
    type: { type: String, enum: ['Apartment', 'Villa', 'House', 'Plot', 'Office', 'Shop'], default: 'Apartment', index: true },
    beds: { type: Number, default: 0 },
    baths: { type: Number, default: 1 },
    area: { type: Number, default: 0 }, // sq ft — built-up (super built-up for commercial, plot area for plots)
    // Filterable details (copied from specs)
    plotArea: { type: Number, default: 0 },
    facing: { type: String, default: '' },
    approval: { type: String, default: '' }, // BDA, BMRDA, BIAAPA, DTCP …
    corner: { type: Boolean, default: false },
    gated: { type: Boolean, default: false },
    // Everything else the lister told us (dimensions, khata, RERA, floors, documents …)
    specs: { type: mongoose.Schema.Types.Mixed, default: {} },
    photoNote: { type: String, default: '' }, // e.g. "Representative photos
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
    seedKey: { type: String, default: '' }, // starter listings added by the server
  },
  { timestamps: true },
);

propertySchema.virtual('loc').get(function loc() {
  return [this.locality, this.city].filter(Boolean).join(', ');
});
propertySchema.set('toJSON', { virtuals: true });

export default mongoose.model('Property', propertySchema);
