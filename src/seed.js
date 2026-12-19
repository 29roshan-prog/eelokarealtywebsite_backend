/* Seed the database:  npm run seed          → admin user, settings, 13 properties
                         npm run seed:samples  → also sample leads + submissions for the admin panel
   Safe to re-run: existing properties are left alone, the admin password is reset to .env. */
import bcrypt from 'bcryptjs';
import mongoose from 'mongoose';
import { config } from './config/env.js';
import { connectDB } from './config/db.js';
import User from './models/User.js';
import Setting from './models/Setting.js';
import Property from './models/Property.js';
import Lead from './models/Lead.js';
import Submission from './models/Submission.js';

import { CLIENT_PROJECTS_DEC26 } from './data/properties.js';

function rng(seed) { return () => { seed |= 0; seed = (seed + 0x6d2b79f5) | 0; let t = Math.imul(seed ^ (seed >>> 15), 1 | seed); t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t; return ((t ^ (t >>> 14)) >>> 0) / 4294967296; }; }

async function samples(props) {
  const R = rng(42), pick = (a) => a[Math.floor(R() * a.length)];
  const wpick = (o) => { const t = Object.values(o).reduce((a, b) => a + b, 0); let x = R() * t; for (const k in o) { x -= o[k]; if (x <= 0) return k; } return Object.keys(o)[0]; };
  const first = ['Aarav', 'Ananya', 'Rohan', 'Priya', 'Karthik', 'Sneha', 'Vikram', 'Divya', 'Arjun', 'Meera', 'Rahul', 'Kavya', 'Siddharth', 'Pooja', 'Nikhil', 'Ishita', 'Aditya', 'Lakshmi', 'Varun', 'Neha'];
  const last = ['Sharma', 'Reddy', 'Iyer', 'Nair', 'Rao', 'Gupta', 'Menon', 'Patel', 'Kumar', 'Shetty', 'Hegde', 'Pillai'];
  const msgs = ['Is the price negotiable?', 'Looking to move in next month.', 'Please share the floor plan.', 'What is the maintenance cost?', 'Can I visit this weekend?', 'Is a home loan available?', ''];
  const DAY = 864e5, now = Date.now(), leads = [];
  for (let i = 0; i < 72; i++) {
    const age = R() ** 1.35 * 60, at = new Date(now - age * DAY), kind = wpick({ enquiry: 34, viewing: 20, whatsapp: 25, call: 13, signup: 8 });
    const p = pick(props), nm = `${pick(first)} ${pick(last)}`, anon = kind === 'whatsapp' && R() > 0.5;
    let status = 'new';
    if (age > 2) status = wpick({ contacted: 40, visit: 20, negotiation: 12, won: 10, lost: 12, new: 6 });
    if (age > 20) status = wpick({ won: 22, lost: 30, negotiation: 14, visit: 14, contacted: 20 });
    leads.push({
      kind, name: anon ? '' : nm, phone: anon ? '' : `9${String(Math.floor(R() * 1e9)).padStart(9, '0')}`, email: R() > 0.5 ? `${nm.toLowerCase().replace(' ', '.')}@example.com` : '',
      message: kind === 'signup' ? 'Search for properties (Buyer / Renter)' : pick(msgs), property: kind === 'signup' ? undefined : p._id, propertyTitle: kind === 'signup' ? '' : p.title,
      propertyLoc: kind === 'signup' ? '' : `${p.locality}, ${p.city}`, source: wpick({ Google: 30, Instagram: 18, Direct: 20, WhatsApp: 12, Facebook: 10, Referral: 6, LinkedIn: 4 }),
      device: R() > 0.38 ? 'Mobile' : 'Desktop', status, agent: status === 'new' ? '' : pick(['Rahul Sharma', 'Priya Nair', 'Ankit Patel', 'Deepa Reddy']), sample: true, createdAt: at, updatedAt: at,
    });
  }
  await Lead.insertMany(leads);
  const subs = [
    ['sale', 'Residential', 'Apartment', 'Whitefield', 'Prestige Shantiniketan', '3', '3', 1680, 'Semi-furnished', 13500000, 'Ramesh Kulkarni', 'Owner', 'pending', 1],
    ['rent', 'Residential', 'Apartment', 'Koramangala', '', '2', '2', 1150, 'Fully furnished', 42000, 'Sunita Menon', 'Owner', 'pending', 0.4],
    ['sale', 'Residential', 'Villa', 'Sarjapur Road', 'Adarsh Palm Retreat', '4', '4', 3400, 'Unfurnished', 32500000, 'Adarsh Developers', 'Builder / Developer', 'pending', 2.2],
    ['rent', 'Commercial', 'Office Space', 'Indiranagar', '', 'Not applicable', '2', 2200, 'Fully furnished', 165000, 'Vivek Anand', 'Agent / Broker', 'pending', 3.1],
    ['sale', 'Resale / owner property', 'Plot / Land', 'Devanahalli', 'Airport Green Meadows', 'Not applicable', '0', 2400, 'Unfurnished', 6800000, 'Lakshmi Narayan', 'Owner', 'pending', 5],
    ['sale', 'Residential', 'Apartment', 'Hebbal', 'Brigade Lakefront', '2', '2', 1240, 'Semi-furnished', 11200000, 'Asha Realtors', 'Agent / Broker', 'changes', 6],
    ['rent', 'Residential', 'Apartment', 'HSR Layout', '', '3', '2', 1500, 'Unfurnished', 38000, 'Mohan Das', 'Owner', 'rejected', 9],
  ];
  const descs = ['Corner unit with east-facing balconies, covered car park and 24-hour security. Close to schools, tech parks and the ring road.', 'Well-maintained home in a gated society with clubhouse, pool and power backup. Walking distance to cafes and the metro.'];
  const SPECS = {
    'Plot / Land': { plotArea: 2400, dimensions: '40 x 60', breadth: 40, length: 60, facing: 'East', roadWidth: 30, openSides: '2', corner: 'Yes', gated: 'Yes', boundaryWall: 'No', floorsAllowed: 'G+2', construction: 'No', approval: 'BIAAPA', khata: 'A-Khata (e-Khata)', ownership: 'Freehold', availability: 'Immediate', docs: ['Sale / title deed', 'Encumbrance certificate (EC)', 'Khata certificate & extract', 'Approved layout plan'] },
    Villa: { plotArea: 2400, totalFloors: 'G+1', facing: 'North-East', gated: 'Yes', garden: 'Yes', lift: 'No', approval: 'BDA', khata: 'A-Khata (e-Khata)', ownership: 'Freehold', otherRooms: ['Pooja room', 'Study'], docs: ['Sale / title deed', 'Occupancy certificate (OC)'] },
  };
  await Submission.insertMany(subs.map((x, i) => {
    const at = new Date(now - x[13] * DAY);
    return {
      ref: `EL-SMP${i}`, purpose: x[0], category: x[1], ptype: x[2], city: 'Bangalore', locality: x[3], project: x[4], beds: x[5], baths: x[6], area: x[7], furnish: x[8], price: x[9],
      availability: 'Ready to move', specs: SPECS[x[2]] || {}, negotiable: R() > 0.5, desc: pick(descs), amenities: ['Parking', 'Lift', 'Power backup', 'Security', 'Gym'].filter(() => R() > 0.35), photos: [],
      contact: { name: x[10], phone: `9${String(Math.floor(R() * 1e9)).padStart(9, '0')}`, email: '', role: x[11] }, source: { channel: pick(['Google', 'Direct', 'Instagram', 'Referral']) },
      status: x[12], history: [{ text: 'Submitted from the website', by: 'Lister', at }], sample: true, createdAt: at, updatedAt: at,
    };
  }));
  console.log(`✓ Added ${leads.length} sample leads and ${subs.length} sample submissions (marked “Sample”)`);
}

async function run() {
  await connectDB();
  const hash = await bcrypt.hash(config.adminPassword, 10);
  await User.findOneAndUpdate({ email: config.adminEmail }, { $set: { name: 'Eeloka Admin', role: 'admin', passwordHash: hash }, $setOnInsert: { email: config.adminEmail } }, { upsert: true });
  console.log(`✓ Admin login → ${config.adminEmail} / ${config.adminPassword}`);
  await Setting.findOneAndUpdate({ key: 'main' }, { $setOnInsert: { key: 'main', whatsapp: config.whatsapp, agents: ['Rahul Sharma', 'Priya Nair', 'Ankit Patel', 'Deepa Reddy'], notifyLister: true } }, { upsert: true });
  if ((await Property.countDocuments()) === 0) {
    await Property.insertMany(CLIENT_PROJECTS_DEC26.map((p) => ({ city: 'Bangalore', status: 'live', ...p })));
    console.log(`✓ Added ${CLIENT_PROJECTS_DEC26.length} properties`);
  } else console.log('• Properties already exist — left unchanged');
  if (process.argv.includes('--samples')) {
    await Lead.deleteMany({ sample: true });
    await Submission.deleteMany({ sample: true });
    await samples(await Property.find().lean());
  }
  await mongoose.disconnect();
  console.log('Done.');
}

run().catch((e) => { console.error(e); process.exit(1); });
