import { cleanSpecs, TYPE_MAP, PROPERTY_TYPES, FACINGS, APPROVALS } from '../utils/specs.js';
import { Router } from 'express';
import mongoose from 'mongoose';
import Property from '../models/Property.js';
import Submission from '../models/Submission.js';
import Lead, { LEAD_KINDS } from '../models/Lead.js';
import Report from '../models/Report.js';
import Setting from '../models/Setting.js';
import { asyncHandler, HttpError } from '../middleware/error.js';
import { uploadPhotos } from '../middleware/upload.js';
import { config } from '../config/env.js';
import { clean, digits, escapeRegex, cleanSource, cleanDevice } from '../utils/helpers.js';

const r = Router();
const PUBLIC_STATUSES = ['live', 'sold'];
const isId = (id) => mongoose.Types.ObjectId.isValid(id);

r.get('/health', (_req, res) => res.json({ ok: true }));

r.get('/settings/public', asyncHandler(async (_req, res) => {
  const s = await Setting.findOne({ key: 'main' }).lean();
  res.json({ whatsapp: (s && s.whatsapp) || config.whatsapp });
}));

/* ── Properties ── */
r.get('/properties', asyncHandler(async (req, res) => {
  const { purpose, q, types, beds, min, max, dev, newOnly, sort, featured, limit } = req.query;
  const f = { status: { $in: PUBLIC_STATUSES } };
  if (purpose === 'sale' || purpose === 'rent') f.purpose = purpose;
  if (types) f.type = { $in: String(types).split(',').filter((t) => PROPERTY_TYPES.includes(t)) };
  if (req.query.facing) f.facing = { $in: String(req.query.facing).split(',').filter((x) => FACINGS.includes(x)) };
  if (req.query.approval) f.approval = { $in: String(req.query.approval).split(',').filter((x) => APPROVALS.includes(x)) };
  if (req.query.corner === '1') f.corner = true;
  if (req.query.gated === '1') f.gated = true;
  if (Number(beds) > 0) f.beds = { $gte: Number(beds) };
  if (Number(min) > 0 || Number(max) > 0) {
    f.priceOnRequest = { $ne: true }; // no number to compare against
    f.price = {};
    if (Number(min) > 0) f.price.$gte = Number(min);
    if (Number(max) > 0) f.price.$lte = Number(max);
  }
  if (dev) f.dev = clean(dev, 80);
  if (newOnly === '1' || newOnly === 'true') f.isNewLaunch = true;
  if (featured === '1') f.featured = true;
  const words = clean(q, 80).split(/\s+/).filter(Boolean);
  if (words.length) {
    f.$and = words.map((w) => {
      const rx = new RegExp(escapeRegex(w), 'i');
      return { $or: [{ title: rx }, { locality: rx }, { city: rx }, { dev: rx }, { type: rx }, { approval: rx }, { facing: rx }] };
    });
  }
  const sorts = { plh: { priceOnRequest: 1, price: 1 }, phl: { priceOnRequest: 1, price: -1 }, // "price on request" listings go last
    new: { createdAt: -1 }, area: { area: -1 } };
  const items = await Property.find(f)
    .sort(sorts[sort] || { featured: -1, status: 1, createdAt: -1 })
    .limit(Math.min(Number(limit) || 200, 200))
    .lean();
  const devs = await Property.distinct('dev', { status: { $in: PUBLIC_STATUSES } });
  res.json({ items: items.map(withLoc), total: items.length, devs: devs.sort() });
}));

r.get('/properties/:id', asyncHandler(async (req, res) => {
  if (!isId(req.params.id)) throw new HttpError(404, 'This property is no longer listed.');
  const p = await Property.findOneAndUpdate({ _id: req.params.id, status: { $in: PUBLIC_STATUSES } }, { $inc: { views: 1 } }, { new: true }).lean();
  if (!p) throw new HttpError(404, 'This property is no longer listed.');
  const similar = await Property.find({ _id: { $ne: p._id }, purpose: p.purpose, status: 'live' }).limit(30).lean();
  similar.sort((a, b) => (b.type === p.type) - (a.type === p.type) || Math.abs(a.price - p.price) - Math.abs(b.price - p.price));
  res.json({ property: withLoc(p), similar: similar.slice(0, 3).map(withLoc) });
}));

r.post('/properties/batch', asyncHandler(async (req, res) => {
  const ids = (Array.isArray(req.body.ids) ? req.body.ids : []).filter(isId).slice(0, 50);
  const items = await Property.find({ _id: { $in: ids }, status: { $in: PUBLIC_STATUSES } }).lean();
  res.json({ items: items.map(withLoc) });
}));

function withLoc(p) {
  return { ...p, id: String(p._id), loc: [p.locality, p.city].filter(Boolean).join(', ') };
}

/* ── Leads ── */
r.post('/leads', asyncHandler(async (req, res) => {
  const b = req.body || {};
  const kind = LEAD_KINDS.includes(b.kind) && b.kind !== 'manual' ? b.kind : null;
  if (!kind) throw new HttpError(400, 'Unknown enquiry type.');
  const name = clean(b.name, 80), phone = clean(b.phone, 20), email = clean(b.email, 120);
  if ((kind === 'enquiry' || kind === 'viewing') && (!name || digits(phone).length < 10)) {
    throw new HttpError(400, 'Add your name and a 10-digit phone number so we can reach you.');
  }
  if (email && !/^\S+@\S+\.\S+$/.test(email)) throw new HttpError(400, 'That email address doesn’t look right.');
  let prop = null;
  if (b.propertyId && isId(b.propertyId)) prop = await Property.findById(b.propertyId).lean();
  const lead = await Lead.create({
    kind, name, phone, email, message: clean(b.message, 1000),
    property: prop ? prop._id : undefined, propertyTitle: prop ? prop.title : '', propertyLoc: prop ? [prop.locality, prop.city].filter(Boolean).join(', ') : '',
    source: cleanSource(b.source), utm: clean(b.utm, 60), device: cleanDevice(b.device),
  });
  res.status(201).json({ ok: true, id: lead._id });
}));

/* ── Post property (goes to admin for approval) ── */
const PURPOSES = { 'For Sale': 'sale', 'For Rent': 'rent', sale: 'sale', rent: 'rent' };
r.post('/submissions', uploadPhotos, asyncHandler(async (req, res) => {
  const b = req.body || {};
  const need = (v, msg) => { if (!clean(v)) throw new HttpError(400, msg); return clean(v); };
  const purpose = PURPOSES[b.purpose];
  if (!purpose) throw new HttpError(400, 'Choose whether the property is for sale or rent.');
  const area = Number(b.area), price = Number(b.price);
  const specs = cleanSpecs(b.specs);
  const isPlot = TYPE_MAP[b.ptype] === 'Plot';
  if (!(area > 50)) throw new HttpError(400, isPlot ? 'Enter the plot area in square feet.' : 'Enter the built-up area in square feet.');
  if (isPlot && !specs.facing) throw new HttpError(400, 'Choose which direction the plot faces.');
  if (!(price > 0)) throw new HttpError(400, 'Enter the expected price.');
  const desc = need(b.desc, 'Add a short description.');
  if (desc.length < 30) throw new HttpError(400, 'Write at least 30 characters in the description.');
  const phone = need(b.cphone, 'Enter your phone number.');
  if (digits(phone).length < 10) throw new HttpError(400, 'Enter a valid 10-digit phone number.');
  let amenities = [];
  try { amenities = JSON.parse(b.amenities || '[]').map((a) => clean(a, 40)).slice(0, 30); } catch { amenities = []; }
  const ref = `EL-${Date.now().toString(36).toUpperCase().slice(-5)}${Math.random().toString(36).slice(2, 4).toUpperCase()}`;
  const sub = await Submission.create({
    ref, purpose, category: clean(b.category, 40), ptype: need(b.ptype, 'Choose the property type.'), city: clean(b.city, 40) || 'Bangalore',
    locality: need(b.locality, 'Enter the locality or area.'), project: clean(b.project, 120), address: clean(b.address, 300), pincode: clean(b.pincode, 6),
    beds: clean(b.beds, 20), baths: clean(b.baths, 10), area, furnish: clean(b.furnish, 30), floor: clean(b.floor, 20), availability: clean(b.availability, 40),
    price, maintenance: Number(b.maintenance) || 0, negotiable: b.negotiable === 'true', availableFrom: clean(b.availableFrom, 20), desc, amenities, specs,
    photos: (req.files || []).map((f) => `/uploads/${f.filename}`),
    contact: { name: need(b.cname, 'Enter your name.'), phone, email: clean(b.cemail, 120), role: clean(b.crole, 40) || 'Owner' },
    source: { channel: cleanSource(b.source), utm: clean(b.utm, 60), referrer: clean(b.referrer, 120), device: cleanDevice(b.device) },
    history: [{ text: 'Submitted from the website', by: 'Lister' }],
  });
  res.status(201).json({ ok: true, ref: sub.ref });
}));

r.get('/submissions/status', asyncHandler(async (req, res) => {
  const refs = String(req.query.refs || '').split(',').map((s) => clean(s, 20)).filter(Boolean).slice(0, 50);
  const subs = await Submission.find({ ref: { $in: refs } }).select('ref status property').lean();
  const props = await Property.find({ _id: { $in: subs.map((s) => s.property).filter(Boolean) } }).select('status').lean();
  res.json({
    items: subs.map((s) => {
      const p = props.find((x) => String(x._id) === String(s.property));
      return { ref: s.ref, status: s.status, propertyId: p ? String(p._id) : null, propertyStatus: p ? p.status : null };
    }),
  });
}));

/* ── Reports ── */
r.post('/reports', asyncHandler(async (req, res) => {
  const { propertyId, reason, details } = req.body || {};
  if (!isId(propertyId)) throw new HttpError(400, 'Unknown property.');
  const p = await Property.findById(propertyId).lean();
  if (!p) throw new HttpError(404, 'Unknown property.');
  await Report.create({ property: p._id, propertyTitle: p.title, reason: clean(reason, 80) || 'Other', details: clean(details, 1000) });
  res.status(201).json({ ok: true });
}));

export default r;
