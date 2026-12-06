import jwt from 'jsonwebtoken';
import { config } from '../config/env.js';
import User from '../models/User.js';

export const signToken = (user) =>
  jwt.sign({ sub: String(user._id), role: user.role }, config.jwtSecret, { expiresIn: user.role === 'admin' ? '12h' : '30d' });

async function readUser(req) {
  const h = req.headers.authorization || '';
  const token = h.startsWith('Bearer ') ? h.slice(7) : null;
  if (!token) return null;
  try {
    const payload = jwt.verify(token, config.jwtSecret);
    return await User.findById(payload.sub);
  } catch {
    return null;
  }
}

export async function optionalUser(req, _res, next) {
  try { req.user = await readUser(req); next(); } catch (e) { next(e); }
}

export async function requireUser(req, res, next) {
  try {
    req.user = await readUser(req);
    if (!req.user) return res.status(401).json({ error: 'Please sign in again.' });
    next();
  } catch (e) { next(e); }
}

export async function requireAdmin(req, res, next) {
  try {
    req.user = await readUser(req);
    if (!req.user) return res.status(401).json({ error: 'Your admin session has expired. Sign in again.' });
    if (req.user.role !== 'admin') return res.status(403).json({ error: 'Admin access only.' });
    next();
  } catch (e) { next(e); }
}
