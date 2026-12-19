import { TYPE_MAP, searchFields } from '../utils/specs.js';
import { Router } from 'express';
import bcrypt from 'bcryptjs';
import mongoose from 'mongoose';
import User from '../models/User.js';
import Property from '../models/Property.js';
import Submission from '../models/Submission.js';
import Lead, { LEAD_STATUS, LEAD_KINDS } from '../models/Lead.js';
import Report from '../models/Report.js';
import Setting from '../models/Setting.js';
import { asyncHandler, HttpError } from '../middleware/error.js';
import { requireAdmin, signToken } from '../middleware/auth.js';
import { config } from '../config/env.js';
import { clean, digits, escapeRegex, DAY, fmtINR, priceLabel, toCSV, locate, cleanSource } from '../utils/helpers.js';

const r = Router();
const isId = (id) => mongoose.Types.ObjectId.isValid(id);
const rangeStart = (q) => { const d = Number(q.range) || 30; return d >= 9999 ? new Date(0) : new Date(Date.now() - d * DAY); };
const STATUS_NAME = { new: 'New', contacted: 'Contacted', visit: 'Site visit', negotiation: 'Negotiation', won: 'Won', lost: 'Lost' };

/* ── Login (the only open admin route) ── */
r.post('/login', asyncHandler(async (req, res) => {
  const email = clean(req.body.email, 120).toLowerCase(), password = String(req.body.password || '');
  const user = await User.findOne({ email, role: 'admin' });
  if (!user || !(await bcrypt.compare(password, user.passwordHash))) throw new HttpError(401, 'Email or password is incorrect.');
  res.json({ token: signToken(user), user: user.toSafe() });
}));

r.use(requireAdmin);
r.get('/me', (req, res) => res.json({ user: req.user.toSafe() }));

async function getSettings() {
  let s = await Setting.findOne({ key: 'main' });
  if (!s) s = await Setting.create({ key: 'main', whatsapp: config.whatsapp, agents: ['Rahul Sharma', 'Priya Nair', 'Ankit Patel', 'Deepa Reddy'] });
  return s;
}

/* ── Dashboard ── */
r.get('/overview', asyncHandler(async (req, res) => {
  const days = Number(req.query.range) || 30;
  const from = rangeStart(req.query), prevFrom = days >= 9999 ? new Date(0) : new Date(Date.now() - 2 * days * DAY);
  const [leads, prevCount, props, pending, recent] = await Promise.all([
    Lead.find({ createdAt: { $gte: from } }).select('kind status source property propertyTitle createdAt').lean(),
    days >= 9999 ? 0 : Lead.countDocuments({ createdAt: { $gte: prevFrom, $lt: from } }),
    Property.find().select('status').lean(),
    Submission.find({ status: 'pending' }).sort({ createdAt: -1 }).lean(),
    Lead.find().sort({ createdAt: -1 }).limit(6).lean(),
  ]);
  const won = leads.filter((l) => l.status === 'won').length;
  const spanDays = days >= 9999 ? 60 : days;
  const today = new Date(); today.setHours(0, 0, 0, 0);
  const perDay = [];
  for (let i = spanDays - 1; i >= 0; i--) {
    const d0 = today.getTime() - i * DAY, d1 = d0 + DAY;
    perDay.push({ date: new Date(d0).toISOString(), v: leads.filter((l) => +new Date(l.createdAt) >= d0 && +new Date(l.createdAt) < d1).length });
  }
  const count = (arr, key) => arr.reduce((m, x) => ((m[x[key] || 'Direct'] = (m[x[key] || 'Direct'] || 0) + 1), m), {});
  const top = {};
  leads.forEach((l) => { if (l.propertyTitle) top[l.propertyTitle] = (top[l.propertyTitle] || 0) + 1; });
  res.json({
    kpis: {
      live: props.filter((p) => p.status === 'live').length,
      sold: props.filter((p) => p.status === 'sold').length,
      paused: props.filter((p) => p.status === 'paused').length,
      pending: pending.length,
      oldestPending: pending.length ? pending[pending.length - 1].createdAt : null,
      leads: leads.length,
      trend: prevCount ? Math.round(((leads.length - prevCount) / prevCount) * 100) : null,
      won,
      conversion: leads.length ? Math.round((won / leads.length) * 100) : 0,
      newLeads: await Lead.countDocuments({ status: 'new' }),
    },
    perDay,
    channels: count(leads, 'kind'),
    sources: count(leads, 'source'),
    pipeline: count(leads, 'status'),
    topProperties: Object.entries(top).map(([label, v]) => ({ label, v })).sort((a, b) => b.v - a.v).slice(0, 6),
    pendingPreview: pending.slice(0, 4),
    recentLeads: recent,
  });
}));

r.get('/alerts', asyncHandler(async (_req, res) => {
  const [pending, oldest, newLeads, reports] = await Promise.all([
    Submission.countDocuments({ status: 'pending' }),
    Submission.findOne({ status: 'pending' }).sort({ createdAt: 1 }).select('createdAt').lean(),
    Lead.find({ status: 'new', createdAt: { $gte: new Date(Date.now() - 2 * DAY) } }).sort({ createdAt: -1 }).limit(6).lean(),
    Report.countDocuments({ resolved: false }),
  ]);
  res.json({ pending, oldestPending: oldest ? oldest.createdAt : null, newLeads, reports, newLeadCount: await Lead.countDocuments({ status: 'new' }) });
}));

/* ── Approvals ── */
r.get('/submissions', asyncHandler(async (req, res) => {
  const f = {};
  const q = clean(req.query.q, 80);
  if (q) { const rx = new RegExp(escapeRegex(q), 'i'); f.$or = [{ locality: rx }, { project: rx }, { 'contact.name': rx }, { 'contact.phone': rx }, { ptype: rx }, { ref: rx }]; }
  const all = await Submission.find(f).sort({ createdAt: -1 }).lean();
  const counts = { pending: 0, changes: 0, approved: 0, rejected: 0 };
  all.forEach((s) => { counts[s.status] += 1; });
  const status = ['pending', 'changes', 'approved', 'rejected'].includes(req.query.status) ? req.query.status : 'pending';
  res.json({ items: all.filter((s) => s.status === status), counts });
}));

async function loadSub(id) {
  if (!isId(id)) throw new HttpError(404, 'Submission not found.');
  const s = await Submission.findById(id);
  if (!s) throw new HttpError(404, 'Submission not found.');
  return s;
}

r.patch('/submissions/:id/checks', asyncHandler(async (req, res) => {
  const s = await loadSub(req.params.id);
  const c = s.checks || {};
  const checks = { identity: !!c.identity, docs: !!c.docs, price: !!c.price, photos: !!c.photos };
  for (const k of ['identity', 'docs', 'price', 'photos']) if (k in req.body) checks[k] = !!req.body[k];
  s.checks = checks;
  await s.save();
  res.json({ item: s });
}));

// "1,200 sq ft East-facing plot in Devanahalli", "4 BHK Villa in Sarjapur Road" …
function autoTitle(s) {
  const type = TYPE_MAP[s.ptype] || 'Apartment';
  const sp = s.specs || {};
  if (type === 'Plot') return `${Number(s.area).toLocaleString('en-IN')} sq ft ${sp.facing ? `${sp.facing}-facing ` : ''}plot in ${s.locality}`;
  const bhk = s.beds && !/not/i.test(s.beds) ? `${s.beds} BHK ` : '';
  const label = { Apartment: 'Apartment', Villa: 'Villa', House: 'Independent House', Office: 'Office Space', Shop: 'Shop' }[type];
  return s.project ? `${bhk}${label} in ${s.project}` : `${bhk}${label} in ${s.locality}`;
}

const BADGE_COLOR = { 'Verified Listing': 'green', 'Verified Owner': 'green', 'RERA Registered': 'blue', 'New Launch': 'orange', 'Premium Listing': 'gold' };

r.post('/submissions/:id/approve', asyncHandler(async (req, res) => {
  const s = await loadSub(req.params.id);
  if (s.status === 'approved' && s.property) throw new HttpError(409, 'This listing is already live.');
  const b = req.body || {};
  const badge = BADGE_COLOR[b.badge] ? b.badge : 'Verified Listing';
  const owner = /owner/i.test(s.contact.role || '');
  const prop = await Property.create({
    title: clean(b.title, 140) || autoTitle(s),
    locality: s.locality, city: s.city, price: s.price, purpose: s.purpose, type: TYPE_MAP[s.ptype] || 'Apartment',
    beds: parseInt(s.beds, 10) || 0, baths: Number.isFinite(parseInt(s.baths, 10)) ? parseInt(s.baths, 10) : 1, area: s.area,
    specs: { ...(s.specs || {}), ...(s.project ? { project: s.project } : {}) }, ...searchFields(s.specs || {}),
    ...(TYPE_MAP[s.ptype] === 'Plot' ? { plotArea: s.area } : {}),
    dev: owner ? 'Private Owner' : s.contact.name, listedBy: { name: s.contact.name, role: s.contact.role, phone: s.contact.phone, email: s.contact.email },
    badge, badgeColor: BADGE_COLOR[badge], images: s.photos, amenities: s.amenities, desc: s.desc,
    agent: { name: clean(b.agent, 60) || 'Eeloka Team', company: b.agent ? 'Eeloka Verified Agent' : 'Eeloka Realty' },
    location: locate(`${s.locality} ${s.project || ''}`), featured: !!b.featured, isNewLaunch: badge === 'New Launch', submission: s._id, sample: s.sample,
  });
  s.status = 'approved';
  s.property = prop._id;
  s.history.push({ text: `Approved and published as “${prop.title}”`, by: req.user.name });
  await s.save();
  res.json({ item: s, property: prop });
}));

r.post('/submissions/:id/changes', asyncHandler(async (req, res) => {
  const s = await loadSub(req.params.id);
  const msg = clean(req.body.message, 1000);
  if (!msg) throw new HttpError(400, 'Write what needs to change.');
  s.status = 'changes';
  s.history.push({ text: `Changes requested — ${msg}`, by: req.user.name });
  await s.save();
  res.json({ item: s });
}));

r.post('/submissions/:id/reject', asyncHandler(async (req, res) => {
  const s = await loadSub(req.params.id);
  const reason = clean(req.body.reason, 80) || 'Other', note = clean(req.body.note, 500);
  s.status = 'rejected';
  s.history.push({ text: `Rejected — ${reason}${note ? ` (${note})` : ''}`, by: req.user.name });
  if (s.property) await Property.findByIdAndUpdate(s.property, { status: 'paused' });
  await s.save();
  res.json({ item: s });
}));

r.post('/submissions/:id/reopen', asyncHandler(async (req, res) => {
  const s = await loadSub(req.params.id);
  s.status = 'pending';
  s.history.push({ text: 'Moved back to review', by: req.user.name });
  await s.save();
  res.json({ item: s });
}));

/* ── Properties ── */
r.get('/properties', asyncHandler(async (req, res) => {
  const [props, leadCounts, subs] = await Promise.all([
    Property.find().sort({ createdAt: -1 }).lean(),
    Lead.aggregate([{ $match: { property: { $ne: null } } }, { $group: { _id: '$property', n: { $sum: 1 } } }]),
    Submission.find({ status: { $ne: 'approved' } }).sort({ createdAt: -1 }).lean(),
  ]);
  const lc = Object.fromEntries(leadCounts.map((x) => [String(x._id), x.n]));
  const rows = [
    ...props.map((p) => ({
      key: `p${p._id}`, kind: 'property', id: String(p._id), title: p.title, loc: [p.locality, p.city].filter(Boolean).join(', '), type: p.type,
      price: priceLabel(p), purpose: p.purpose, status: p.status, featured: p.featured, by: p.listedBy?.name || p.dev, role: p.listedBy?.role || (p.dev === 'Private Owner' ? 'Owner' : 'Builder / Developer'),
      agent: p.agent?.name || '', leads: lc[String(p._id)] || 0, at: p.createdAt, img: p.images?.[0] || '', views: p.views, sample: p.sample, fromSubmission: !!p.submission,
    })),
    ...subs.map((s) => ({
      key: `s${s._id}`, kind: 'submission', subId: String(s._id), title: s.project || `${s.ptype} in ${s.locality}`, loc: [s.locality, s.city].filter(Boolean).join(', '),
      type: TYPE_MAP[s.ptype] || s.ptype, price: fmtINR(s.price) + (s.purpose === 'rent' ? '/mo' : ''), purpose: s.purpose, status: s.status,
      by: s.contact.name, role: s.contact.role, agent: '', leads: 0, at: s.createdAt, img: s.photos?.[0] || '', sample: s.sample,
    })),
  ];
  res.json({ items: rows });
}));

r.get('/properties/:id', asyncHandler(async (req, res) => {
  if (!isId(req.params.id)) throw new HttpError(404, 'Property not found.');
  const p = await Property.findById(req.params.id).lean();
  if (!p) throw new HttpError(404, 'Property not found.');
  const [leads, reports] = await Promise.all([Lead.find({ property: p._id }).sort({ createdAt: -1 }).limit(30).lean(), Report.find({ property: p._id }).sort({ createdAt: -1 }).lean()]);
  res.json({ property: p, leads, reports });
}));

r.patch('/properties/:id', asyncHandler(async (req, res) => {
  if (!isId(req.params.id)) throw new HttpError(404, 'Property not found.');
  const b = req.body || {}, set = {};
  if (['live', 'paused', 'sold'].includes(b.status)) set.status = b.status;
  if (typeof b.featured === 'boolean') set.featured = b.featured;
  if (b.price !== undefined && Number(b.price) > 0) { set.price = Number(b.price); set.priceOnRequest = false; }
  if (b.title !== undefined && clean(b.title)) set.title = clean(b.title, 140);
  if (b.badge && BADGE_COLOR[b.badge]) { set.badge = b.badge; set.badgeColor = BADGE_COLOR[b.badge]; set.isNewLaunch = b.badge === 'New Launch'; }
  if (set.status === 'sold') set.badgeColor = 'gray';
  const p = await Property.findByIdAndUpdate(req.params.id, set, { new: true });
  if (!p) throw new HttpError(404, 'Property not found.');
  res.json({ item: p });
}));

r.delete('/properties/:id', asyncHandler(async (req, res) => {
  if (!isId(req.params.id)) throw new HttpError(404, 'Property not found.');
  await Property.findByIdAndDelete(req.params.id);
  res.json({ ok: true });
}));

/* ── Leads ── */
r.get('/leads', asyncHandler(async (req, res) => {
  const f = { createdAt: { $gte: rangeStart(req.query) } };
  if (LEAD_STATUS.includes(req.query.status)) f.status = req.query.status;
  if (LEAD_KINDS.includes(req.query.kind)) f.kind = req.query.kind;
  if (req.query.source && req.query.source !== 'all') f.source = clean(req.query.source, 40);
  const q = clean(req.query.q, 80);
  if (q) { const rx = new RegExp(escapeRegex(q), 'i'); f.$or = [{ name: rx }, { phone: rx }, { email: rx }, { propertyTitle: rx }, { agent: rx }, { source: rx }]; }
  res.json({ items: await Lead.find(f).sort({ createdAt: -1 }).limit(1000).lean() });
}));

r.post('/leads', asyncHandler(async (req, res) => {
  const b = req.body || {};
  if (!clean(b.name)) throw new HttpError(400, 'Enter a name.');
  if (digits(b.phone).length < 10) throw new HttpError(400, 'Enter a 10-digit phone number.');
  let prop = null;
  if (b.propertyId && isId(b.propertyId)) prop = await Property.findById(b.propertyId).lean();
  const lead = await Lead.create({
    kind: 'manual', name: clean(b.name, 80), phone: clean(b.phone, 20), email: clean(b.email, 120), message: clean(b.message, 1000),
    property: prop?._id, propertyTitle: prop?.title || '', propertyLoc: prop ? [prop.locality, prop.city].join(', ') : '', source: cleanSource(b.source), device: '',
    history: [{ text: `Added by ${req.user.name}` }],
  });
  res.status(201).json({ item: lead });
}));

r.patch('/leads/:id', asyncHandler(async (req, res) => {
  if (!isId(req.params.id)) throw new HttpError(404, 'Lead not found.');
  const lead = await Lead.findById(req.params.id);
  if (!lead) throw new HttpError(404, 'Lead not found.');
  const b = req.body || {};
  if (LEAD_STATUS.includes(b.status) && b.status !== lead.status) { lead.status = b.status; lead.history.push({ text: `Stage → ${STATUS_NAME[b.status]}` }); }
  if (typeof b.agent === 'string' && b.agent !== lead.agent) { lead.agent = clean(b.agent, 60); lead.history.push({ text: lead.agent ? `Assigned to ${lead.agent}` : 'Unassigned' }); }
  await lead.save();
  res.json({ item: lead });
}));

r.post('/leads/:id/notes', asyncHandler(async (req, res) => {
  if (!isId(req.params.id)) throw new HttpError(404, 'Lead not found.');
  const text = clean(req.body.text, 1000);
  if (!text) throw new HttpError(400, 'Write a note first.');
  const lead = await Lead.findById(req.params.id);
  if (!lead) throw new HttpError(404, 'Lead not found.');
  lead.notes.push({ text, by: req.user.name });
  await lead.save();
  res.json({ item: lead });
}));

r.delete('/leads/:id', asyncHandler(async (req, res) => {
  if (!isId(req.params.id)) throw new HttpError(404, 'Lead not found.');
  await Lead.findByIdAndDelete(req.params.id);
  res.json({ ok: true });
}));

/* ── Lead sources ── */
r.get('/sources', asyncHandler(async (req, res) => {
  const [leads, subs] = await Promise.all([
    Lead.find({ createdAt: { $gte: rangeStart(req.query) } }).select('kind status source device propertyLoc').lean(),
    Submission.find({ createdAt: { $gte: rangeStart(req.query) } }).select('contact.role source').lean(),
  ]);
  const group = (key) => {
    const m = {};
    leads.forEach((l) => { const k = (typeof key === 'function' ? key(l) : l[key]) || 'Unknown'; m[k] = m[k] || { label: k, v: 0, won: 0 }; m[k].v += 1; if (l.status === 'won') m[k].won += 1; });
    return Object.values(m).map((x) => ({ ...x, conv: x.v ? Math.round((x.won / x.v) * 100) : 0 })).sort((a, b) => b.v - a.v);
  };
  const roles = {};
  subs.forEach((s) => { const k = s.contact?.role || 'Owner'; roles[k] = (roles[k] || 0) + 1; });
  res.json({
    total: leads.length,
    channels: group('kind'),
    sources: group('source'),
    devices: group('device'),
    localities: group((l) => (l.propertyLoc || '').split(',')[0].trim()).filter((x) => x.label !== 'Unknown').slice(0, 8),
    submissionsByRole: Object.entries(roles).map(([label, v]) => ({ label, v })).sort((a, b) => b.v - a.v),
  });
}));

/* ── Listers ── */
async function listers() {
  const [subs, props, leads] = await Promise.all([Submission.find().lean(), Property.find().lean(), Lead.find({ property: { $ne: null } }).select('property').lean()]);
  const m = {};
  const leadCount = (ids) => leads.filter((l) => ids.includes(String(l.property))).length;
  subs.forEach((s) => {
    const k = `p${digits(s.contact.phone) || s.contact.name}`;
    m[k] = m[k] || { key: k, name: s.contact.name, role: s.contact.role || 'Owner', phone: s.contact.phone, email: s.contact.email || '', submissions: [], properties: [], last: 0, sample: s.sample };
    m[k].submissions.push({ id: String(s._id), title: s.project || `${s.ptype} in ${s.locality}`, price: fmtINR(s.price), status: s.status, at: s.createdAt });
    m[k].last = Math.max(m[k].last, +new Date(s.createdAt));
  });
  props.filter((p) => !p.submission).forEach((p) => {
    const k = `d${p.dev}`;
    m[k] = m[k] || { key: k, name: p.dev, role: p.dev === 'Private Owner' ? 'Owner' : 'Builder / Developer', phone: '', email: '', submissions: [], properties: [], last: 0 };
    m[k].properties.push({ id: String(p._id), title: p.title, price: priceLabel(p), status: p.status });
  });
  props.filter((p) => p.submission).forEach((p) => {
    const owner = Object.values(m).find((o) => o.submissions.some((s) => String(s.id) === String(p.submission)));
    if (owner) owner.properties.push({ id: String(p._id), title: p.title, price: priceLabel(p), status: p.status });
  });
  return Object.values(m).map((o) => ({
    ...o,
    total: o.properties.length + o.submissions.filter((s) => s.status !== 'approved').length,
    live: o.properties.filter((p) => p.status === 'live').length,
    pending: o.submissions.filter((s) => s.status === 'pending' || s.status === 'changes').length,
    leads: leadCount(o.properties.map((p) => p.id)),
  })).sort((a, b) => b.last - a.last || b.total - a.total);
}
r.get('/listers', asyncHandler(async (_req, res) => res.json({ items: await listers() })));

/* ── Reports ── */
r.get('/reports', asyncHandler(async (_req, res) => res.json({ items: await Report.find().sort({ createdAt: -1 }).limit(200).lean() })));
r.patch('/reports/:id', asyncHandler(async (req, res) => {
  if (!isId(req.params.id)) throw new HttpError(404, 'Report not found.');
  res.json({ item: await Report.findByIdAndUpdate(req.params.id, { resolved: !!req.body.resolved }, { new: true }) });
}));

/* ── Settings ── */
r.get('/settings', asyncHandler(async (_req, res) => res.json({ settings: await getSettings() })));
r.put('/settings', asyncHandler(async (req, res) => {
  const s = await getSettings(), b = req.body || {};
  if (b.whatsapp !== undefined) { const d = digits(b.whatsapp); if (d.length < 10 || d.length > 13) throw new HttpError(400, 'Enter the number with country code, e.g. 919591188666.'); s.whatsapp = d; }
  if (Array.isArray(b.agents)) s.agents = [...new Set(b.agents.map((a) => clean(a, 60)).filter(Boolean))].slice(0, 50);
  if (typeof b.notifyLister === 'boolean') s.notifyLister = b.notifyLister;
  await s.save();
  res.json({ settings: s });
}));

r.post('/samples/clear', asyncHandler(async (_req, res) => {
  const [a, b, c] = await Promise.all([Lead.deleteMany({ sample: true }), Submission.deleteMany({ sample: true }), Property.deleteMany({ sample: true, submission: { $ne: null } })]);
  res.json({ removed: (a.deletedCount || 0) + (b.deletedCount || 0) + (c.deletedCount || 0) });
}));

/* ── CSV export ── */
r.get('/export/:kind', asyncHandler(async (req, res) => {
  let rows;
  if (req.params.kind === 'leads') {
    const leads = await Lead.find().sort({ createdAt: -1 }).lean();
    rows = [['Received', 'Name', 'Phone', 'Email', 'Channel', 'Source', 'Device', 'Property', 'Locality', 'Stage', 'Agent', 'Message', 'Notes'],
      ...leads.map((l) => [l.createdAt, l.name, l.phone, l.email, l.kind, l.source, l.device, l.propertyTitle, l.propertyLoc, STATUS_NAME[l.status], l.agent, l.message, (l.notes || []).map((n) => n.text).join(' | ')])];
  } else if (req.params.kind === 'properties') {
    const props = await Property.find().sort({ createdAt: -1 }).lean();
    rows = [['Title', 'Locality', 'City', 'Type', 'Purpose', 'Price', 'Status', 'Featured', 'Listed by', 'Phone', 'Agent', 'Views', 'Added'],
      ...props.map((p) => [p.title, p.locality, p.city, p.type, p.purpose, priceLabel(p), p.status, p.featured ? 'Yes' : '', p.listedBy?.name || p.dev, p.listedBy?.phone || '', p.agent?.name, p.views, p.createdAt])];
  } else if (req.params.kind === 'submissions') {
    const subs = await Submission.find().sort({ createdAt: -1 }).lean();
    rows = [['Ref', 'Submitted', 'Status', 'Purpose', 'Type', 'Locality', 'Project', 'Price', 'Area', 'Lister', 'Role', 'Phone', 'Email', 'Source'],
      ...subs.map((s) => [s.ref, s.createdAt, s.status, s.purpose, s.ptype, s.locality, s.project, s.price, s.area, s.contact.name, s.contact.role, s.contact.phone, s.contact.email, s.source?.channel])];
  } else if (req.params.kind === 'listers') {
    rows = [['Name', 'Role', 'Phone', 'Email', 'Listings', 'Live', 'Pending', 'Leads'], ...(await listers()).map((o) => [o.name, o.role, o.phone, o.email, o.total, o.live, o.pending, o.leads])];
  } else throw new HttpError(404, 'Unknown export.');
  res.setHeader('Content-Type', 'text/csv; charset=utf-8');
  res.setHeader('Content-Disposition', `attachment; filename="eeloka-${req.params.kind}-${new Date().toISOString().slice(0, 10)}.csv"`);
  res.send(`﻿${toCSV(rows)}`);
}));

export default r;
