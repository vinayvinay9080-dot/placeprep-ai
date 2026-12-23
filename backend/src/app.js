import express from 'express';
import cors from 'cors';
import api from './routes/api.js';

const app = express();
app.use(cors({ origin: process.env.CLIENT_URL || true, credentials: true }));
app.use(express.json({ limit: '1mb' }));
app.get('/', (req,res)=>res.json({ app:'PlacePrep AI by Vinay', status:'running', docs:'/api/health' }));
app.use('/api', api);
app.use((req,res)=>res.status(404).json({ error:'Route not found' }));
export default app;
