import { Router } from 'express';
import bcrypt from 'bcryptjs';
import mongoose from 'mongoose';
import User from '../models/User.js';
import Lead from '../models/Lead.js';
import { asyncHandler, HttpError } from '../middleware/error.js';
import { requireUser, signToken } from '../middleware/auth.js';
import { clean, digits, cleanSource, cleanDevice } from '../utils/helpers.js';

const r = Router();

r.post('/register', asyncHandler(async (req, res) => {
  const b = req.body || {};
  const name = clean(b.name, 80), email = clean(b.email, 120).toLowerCase(), phone = clean(b.phone, 20), password = String(b.password || '');
  if (!name) throw new HttpError(400, 'Enter your full name.');
  if (!/^\S+@\S+\.\S+$/.test(email)) throw new HttpError(400, 'Enter a valid email address.');
  if (digits(phone).length < 10) throw new HttpError(400, 'Enter a valid 10-digit phone number.');
  if (password.length < 6) throw new HttpError(400, 'Use at least 6 characters for your password.');
  if (await User.findOne({ email })) throw new HttpError(409, 'An account with this email already exists. Sign in instead.');
  const user = await User.create({ name, email, phone, intent: clean(b.intent, 80), passwordHash: await bcrypt.hash(password, 10) });
  await Lead.create({ kind: 'signup', name, phone, email, message: user.intent, source: cleanSource(b.source), utm: clean(b.utm, 60), device: cleanDevice(b.device) });
  res.status(201).json({ token: signToken(user), user: user.toSafe() });
}));

r.post('/login', asyncHandler(async (req, res) => {
  const id = clean(req.body.email, 120).toLowerCase(), password = String(req.body.password || '');
  if (!id || !password) throw new HttpError(400, 'Enter your email or phone and password.');
  const user = id.includes('@') ? await User.findOne({ email: id }) : await User.findOne({ phone: { $regex: digits(id).slice(-10) + '$' } });
  if (!user || !(await bcrypt.compare(password, user.passwordHash))) throw new HttpError(401, 'Email/phone or password is incorrect.');
  res.json({ token: signToken(user), user: user.toSafe() });
}));

r.get('/me', requireUser, (req, res) => res.json({ user: req.user.toSafe() }));

r.put('/me', requireUser, asyncHandler(async (req, res) => {
  const b = req.body || {};
  if (b.name !== undefined) { if (!clean(b.name)) throw new HttpError(400, 'Enter your name.'); req.user.name = clean(b.name, 80); }
  if (b.phone !== undefined) { if (b.phone && digits(b.phone).length < 10) throw new HttpError(400, 'Enter a valid 10-digit phone number.'); req.user.phone = clean(b.phone, 20); }
  if (b.intent !== undefined) req.user.intent = clean(b.intent, 80);
  await req.user.save();
  res.json({ user: req.user.toSafe() });
}));

r.put('/saved', requireUser, asyncHandler(async (req, res) => {
  const ids = (Array.isArray(req.body.saved) ? req.body.saved : []).filter((id) => mongoose.Types.ObjectId.isValid(id)).slice(0, 200);
  req.user.saved = ids;
  await req.user.save();
  res.json({ saved: req.user.saved });
}));

export default r;
