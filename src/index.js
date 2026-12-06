import express from 'express';
import cors from 'cors';
import helmet from 'helmet';
import morgan from 'morgan';
import rateLimit from 'express-rate-limit';
import path from 'node:path';
import fs from 'node:fs';
import { fileURLToPath } from 'node:url';
import { config } from './config/env.js';
import { connectDB } from './config/db.js';
import { UPLOAD_DIR } from './middleware/upload.js';
import { notFound, errorHandler } from './middleware/error.js';
import publicRoutes from './routes/public.js';
import authRoutes from './routes/auth.js';
import adminRoutes from './routes/admin.js';
import { ensureBaseData } from './bootstrap.js';

const app = express();
const here = path.dirname(fileURLToPath(import.meta.url));
fs.mkdirSync(UPLOAD_DIR, { recursive: true });

app.set('trust proxy', 1);
app.use(helmet({ crossOriginResourcePolicy: { policy: 'cross-origin' }, contentSecurityPolicy: false }));
app.use(cors({ origin: config.clientUrls, credentials: false }));
app.use(express.json({ limit: '1mb' }));
if (!config.isProd) app.use(morgan('dev'));

const writeLimit = rateLimit({ windowMs: 10 * 60 * 1000, limit: 60, standardHeaders: true, legacyHeaders: false, message: { error: 'Too many requests. Please wait a few minutes.' } });
const loginLimit = rateLimit({ windowMs: 15 * 60 * 1000, limit: 20, standardHeaders: true, legacyHeaders: false, message: { error: 'Too many sign-in attempts. Try again in 15 minutes.' } });

app.use('/uploads', express.static(UPLOAD_DIR, { maxAge: '30d' }));
app.post(['/api/leads', '/api/submissions', '/api/reports'], writeLimit);
app.post(['/api/auth/login', '/api/auth/register', '/api/admin/login'], loginLimit);
app.use('/api', publicRoutes);
app.use('/api/auth', authRoutes);
app.use('/api/admin', adminRoutes);
app.use('/api', notFound);

// In production, serve the built React apps (client/dist) from this server.
const dist = path.resolve(here, '../../client/dist');
if (fs.existsSync(dist)) {
  app.use(express.static(dist, { index: false }));
  app.get(/^\/admin(\/.*)?$/, (_req, res) => res.sendFile(path.join(dist, 'admin', 'index.html')));
  app.get(/^(?!\/api|\/uploads).*/, (_req, res) => res.sendFile(path.join(dist, 'index.html')));
}

app.use(errorHandler);

connectDB()
  .then(ensureBaseData)
  .then(() => app.listen(config.port, () => console.log(`✓ API running → http://localhost:${config.port}/api`)))
  .catch((e) => { console.error(e.message || e); process.exit(1); });

export default app;
