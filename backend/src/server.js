import 'dotenv/config';
import bcrypt from 'bcryptjs';
import app from './app.js';
import { connectDB } from './config/db.js';
import { db, insert } from './services/store.js';

await connectDB();
if (!db.users.some(u=>u.email==='demo@placeprep.ai')) {
  insert('users', { name:'Demo Student', email:'demo@placeprep.ai', passwordHash: await bcrypt.hash('demo1234',10), branch:'CSE', graduationYear:2029, skills:['Python','React'], goal:'Crack campus placements' });
}
const port = process.env.PORT || 5000;
app.listen(port, () => console.log(`PlacePrep AI backend running on http://localhost:${port}`));
