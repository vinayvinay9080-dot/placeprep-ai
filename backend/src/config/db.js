import mongoose from 'mongoose';
import { loadFromMongo } from '../services/store.js';

export async function connectDB() {
  const uri = process.env.MONGODB_URI;
  if (!uri) { console.log('MongoDB not configured: using in-memory development store.'); return false; }
  try {
    await mongoose.connect(uri);
    await loadFromMongo();
    console.log('MongoDB connected');
    return true;
  } catch (error) {
    console.error('MongoDB connection failed, using in-memory store:', error.message);
    return false;
  }
}
