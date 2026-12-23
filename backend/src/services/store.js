import crypto from 'node:crypto';
import mongoose from 'mongoose';
import { models } from '../models/index.js';

// Fast in-memory cache for local development. When MongoDB is connected,
// every record is also persisted to its Mongoose collection and loaded on boot.
export const db = { users: [], interviews: [], interviewAnswers: [], aptitudeAttempts: [], resumeAnalyses: [], studyPlans: [], codingProgress: [], activities: [] };

export async function loadFromMongo() {
  if (mongoose.connection.readyState !== 1) return;
  for (const [key, Model] of Object.entries(models)) {
    const docs = await Model.find({}).lean();
    db[key] = docs.map(d => ({ ...(d.data || {}), id: d._id.toString(), userId: d.userId, createdAt: d.createdAt }));
  }
}

export function insert(collection, record) {
  const item = { id: crypto.randomUUID(), createdAt: new Date().toISOString(), ...record };
  db[collection].push(item);
  if (mongoose.connection.readyState === 1 && models[collection]) {
    const { id, ...rest } = item;
    models[collection].create({ _id: new mongoose.Types.ObjectId(), userId: item.userId || item.id, data: rest }).catch(() => {});
  }
  return item;
}

export function activity(userId, type, title, minutes = 5) {
  return insert('activities', { userId, type, title, minutes });
}
