import 'dotenv/config';

export const config = {
  port: Number(process.env.PORT) || 5000,
  mongoUri: process.env.MONGO_URI || 'mongodb://127.0.0.1:27017/eeloka',
  jwtSecret: process.env.JWT_SECRET || 'dev-only-secret-change-me',
  adminEmail: (process.env.ADMIN_EMAIL || 'admin@eeloka.com').toLowerCase(),
  adminPassword: process.env.ADMIN_PASSWORD || 'Eeloka@2026',
  whatsapp: process.env.WHATSAPP_NUMBER || '919591188666',
  clientUrls: (process.env.CLIENT_URL || 'http://localhost:5173').split(',').map((s) => s.trim()).filter(Boolean),
  isProd: process.env.NODE_ENV === 'production',
};

if (config.isProd && config.jwtSecret === 'dev-only-secret-change-me') {
  console.warn('⚠  JWT_SECRET is not set. Set it in server/.env before going live.');
}
