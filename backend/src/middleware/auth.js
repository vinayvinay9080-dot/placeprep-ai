import jwt from 'jsonwebtoken';
import { db } from '../services/store.js';

export const secret = () => process.env.JWT_SECRET || 'placeprep-dev-secret-change-me';
export function auth(req, res, next) {
  const token = req.headers.authorization?.replace('Bearer ', '');
  if (!token) return res.status(401).json({ error: 'Login required' });
  try {
    const payload = jwt.verify(token, secret());
    req.user = db.users.find(u => u.id === payload.id);
    if (!req.user) return res.status(401).json({ error: 'User not found' });
    next();
  } catch { return res.status(401).json({ error: 'Invalid or expired token' }); }
}
export const publicUser = u => ({ id: u.id, name: u.name, email: u.email, branch: u.branch || '', graduationYear: u.graduationYear || '', skills: u.skills || [], goal: u.goal || '' });
