/* Runs every time the server starts. Makes sure a fresh database is usable
   without running the seed script: creates the admin login (only if no admin
   exists yet), the settings record and the starter properties (only if there
   are no properties at all). Existing data is never changed. */
import bcrypt from 'bcryptjs';
import { config } from './config/env.js';
import User from './models/User.js';
import Setting from './models/Setting.js';
import Property from './models/Property.js';
import { PROPERTIES } from './data/properties.js';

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
  if (!(await Setting.findOne({ key: 'main' }))) {
    await Setting.create({ key: 'main', whatsapp: config.whatsapp, agents: ['Rahul Sharma', 'Priya Nair', 'Ankit Patel', 'Deepa Reddy'], notifyLister: true });
  }
  if ((await Property.countDocuments()) === 0) {
    await Property.insertMany(PROPERTIES.map((p) => ({ city: 'Bangalore', status: 'live', ...p })));
    console.log(`✓ Database was empty — added ${PROPERTIES.length} properties`);
  }
}
