import mongoose from 'mongoose';
import { config } from './env.js';

export async function connectDB() {
  mongoose.set('strictQuery', true);
  try {
    await mongoose.connect(config.mongoUri, { serverSelectionTimeoutMS: 6000 });
    console.log(`✓ MongoDB connected → ${config.mongoUri}`);
  } catch (err) {
    console.error('\n✗ Could not connect to MongoDB at', config.mongoUri);
    console.error('  Is MongoDB running? On Windows: open "Services" and start "MongoDB Server",');
    console.error('  or run `mongod` in a terminal. See README.md › Install MongoDB.\n');
    throw err;
  }
}
