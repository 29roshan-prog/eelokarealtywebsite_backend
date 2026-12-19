/* Runs every time the server starts. Makes sure a fresh database is usable
   without running the seed script: creates the admin login (only if no admin
   exists yet), the settings record and the starter properties (only if there
   are no properties at all; the plot & villa batch is added once to existing sites). Existing data is never changed. */
import bcrypt from 'bcryptjs';
import { config } from './config/env.js';
import User from './models/User.js';
import Setting from './models/Setting.js';
import Property from './models/Property.js';
import { PROPERTIES, PLOTS_AND_VILLAS, CLIENT_PROJECTS, CLIENT_PROJECTS_DEC26 } from './data/properties.js';

export async function ensureBaseData() {
  if (!(await User.findOne({ role: 'admin' }))) {
    const passwordHash = await bcrypt.hash(config.adminPassword, 10);
    await User.findOneAndUpdate(
      { email: config.adminEmail.toLowerCase() },
      { $set: { role: 'admin', passwordHash }, $setOnInsert: { name: 'Eeloka Admin', email: config.adminEmail.toLowerCase() } },
      { upsert: true },
    );
    console.log(`✓ Created admin login → ${config.adminEmail}`);
  }
  let settings = await Setting.findOne({ key: 'main' });
  if (!settings) {
    settings = await Setting.create({ key: 'main', whatsapp: config.whatsapp, agents: ['Rahul Sharma', 'Priya Nair', 'Ankit Patel', 'Deepa Reddy'], notifyLister: true });
  }
  const add = (list) => Property.insertMany(list.map((p) => ({ city: 'Bangalore', status: 'live', ...p })));
  // Starter batches. Since version 4 the site lists only the client's project list (CLIENT_PROJECTS_DEC26);
  // the earlier demo listings are removed once. Listings people posted (and admin approved) are never touched.
  const LATEST = 4;
  const version = settings.starterVersion || 0;
  const OLD = [...PROPERTIES, ...PLOTS_AND_VILLAS, ...CLIENT_PROJECTS];
  if ((await Property.countDocuments()) === 0) {
    await add(CLIENT_PROJECTS_DEC26);
    console.log(`✓ Database was empty — added ${CLIENT_PROJECTS_DEC26.length} projects`);
  } else if (version < LATEST) {
    const oldStarters = await Property.find({
      $or: [{ seedKey: { $in: OLD.map((p) => p.seedKey).filter(Boolean) } }, { title: { $in: OLD.map((p) => p.title) } }],
    }).select('_id title submission').lean();
    const ids = oldStarters.filter((p) => !p.submission).map((p) => p._id);
    if (ids.length) { await Property.deleteMany({ _id: { $in: ids } }); console.log(`✓ Removed ${ids.length} old demo listings`); }
    const have = new Set((await Property.find({ seedKey: { $in: CLIENT_PROJECTS_DEC26.map((p) => p.seedKey) } }).select('seedKey').lean()).map((p) => p.seedKey));
    const missing = CLIENT_PROJECTS_DEC26.filter((p) => !have.has(p.seedKey));
    if (missing.length) { await add(missing); console.log(`✓ Added ${missing.length} projects: ${missing.map((p) => p.title).join(', ')}`); }
  }
  if (version < LATEST) { settings.starterVersion = LATEST; await settings.save(); }
}
