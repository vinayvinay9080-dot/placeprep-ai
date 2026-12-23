import express from 'express';
import bcrypt from 'bcryptjs';
import jwt from 'jsonwebtoken';
import multer from 'multer';
import pdfParse from 'pdf-parse';
import { auth, publicUser, secret } from '../middleware/auth.js';
import { activity, db, insert } from '../services/store.js';
import { askAI, fallbackEvaluation, fallbackPlan, fallbackResume } from '../services/ai.js';
import { aptitudeQuestions, codingProblems, companies, interviewBank, technicalQuestions } from '../data/content.js';

const router = express.Router();
const upload = multer({ storage: multer.memoryStorage(), limits: { fileSize: 5 * 1024 * 1024 }, fileFilter: (req, file, cb) => cb(file.mimetype === 'application/pdf' ? null : new Error('Only PDF resumes are allowed'), file.mimetype === 'application/pdf') });
const tokenFor = user => jwt.sign({ id: user.id }, secret(), { expiresIn: '7d' });

router.get('/health', (req, res) => res.json({ ok: true, app: 'PlacePrep AI by Vinay', ai: Boolean(process.env.GEMINI_API_KEY), database: process.env.MONGODB_URI ? 'mongodb-configured' : 'in-memory-dev' }));

router.post('/auth/register', async (req, res) => {
  const { name, email, password } = req.body || {};
  if (!name || !/^\S+@\S+\.\S+$/.test(email || '') || !password || password.length < 6) return res.status(400).json({ error: 'Enter name, valid email and password of at least 6 characters.' });
  if (db.users.some(u => u.email === email.toLowerCase())) return res.status(409).json({ error: 'Account already exists. Please login.' });
  const user = insert('users', { name, email: email.toLowerCase(), passwordHash: await bcrypt.hash(password, 10), skills: [] });
  activity(user.id, 'auth', 'Created PlacePrep AI account', 1);
  res.status(201).json({ token: tokenFor(user), user: publicUser(user) });
});

router.post('/auth/login', async (req, res) => {
  const { email, password } = req.body || {};
  const user = db.users.find(u => u.email === String(email || '').toLowerCase());
  if (!user || !(await bcrypt.compare(password || '', user.passwordHash))) return res.status(401).json({ error: 'Invalid email or password.' });
  res.json({ token: tokenFor(user), user: publicUser(user) });
});

router.get('/auth/me', auth, (req, res) => res.json({ user: publicUser(req.user) }));
router.put('/profile', auth, (req, res) => {
  const allowed = ['name','branch','graduationYear','skills','goal'];
  for (const key of allowed) if (req.body[key] !== undefined) req.user[key] = req.body[key];
  activity(req.user.id, 'profile', 'Updated profile', 2);
  res.json({ user: publicUser(req.user) });
});

router.get('/dashboard', auth, (req, res) => {
  const uid = req.user.id;
  const interviews = db.interviews.filter(x => x.userId === uid);
  const aptitude = db.aptitudeAttempts.filter(x => x.userId === uid);
  const coding = db.codingProgress.filter(x => x.userId === uid && x.done);
  const plans = db.studyPlans.filter(x => x.userId === uid);
  const activities = db.activities.filter(x => x.userId === uid);
  const tasks = plans.flatMap(p => p.schedule.flatMap(d => d.tasks));
  const weekly = ['Mon','Tue','Wed','Thu','Fri','Sat','Sun'].map((day, i) => ({ day, minutes: activities.filter(a => new Date(a.createdAt).getDay() === (i + 1) % 7).reduce((s,a)=>s+(a.minutes||0),0) }));
  res.json({
    stats: {
      preparationHours: +(activities.reduce((s,a)=>s+(a.minutes||0),0)/60).toFixed(1),
      mockInterviews: interviews.length,
      averageInterviewScore: interviews.length ? Math.round(interviews.reduce((s,x)=>s+(x.score||0),0)/interviews.length) : 0,
      aptitudeAccuracy: aptitude.length ? Math.round(aptitude.reduce((s,x)=>s+x.accuracy,0)/aptitude.length) : 0,
      codingCompleted: coding.length,
      studyPlanProgress: tasks.length ? Math.round(tasks.filter(t=>t.done).length/tasks.length*100) : 0
    },
    weekly, recentActivities: activities.slice(-8).reverse()
  });
});

router.post('/interview/start', auth, async (req, res) => {
  const category = interviewBank[req.body.category] ? req.body.category : 'HR';
  const difficulty = req.body.difficulty || 'Beginner';
  let questions = interviewBank[category];
  const ai = await askAI(`Generate exactly 4 ${difficulty} ${category} placement interview questions for an engineering student. Return one question per line, no numbering.`);
  if (ai) questions = ai.split('\n').map(x=>x.replace(/^[-*\d.\s]+/,'').trim()).filter(Boolean).slice(0,4);
  res.json({ category, difficulty, source: ai ? 'gemini' : 'fallback-question-bank', questions });
});

router.post('/interview/evaluate', auth, async (req, res) => {
  const { category='HR', difficulty='Beginner', answers=[] } = req.body || {};
  if (!answers.length || answers.some(a=>!a.answer?.trim())) return res.status(400).json({ error: 'Answer every question before submitting.' });
  const evaluations = [];
  for (const item of answers) {
    const ai = await askAI(`Evaluate this placement interview answer. Return JSON only with score (0-100), strengths array, weaknesses array, feedback string.\nQuestion: ${item.question}\nAnswer: ${item.answer}`);
    let parsed = null;
    try { parsed = ai ? JSON.parse(ai.replace(/```json|```/g,'')) : null; } catch {}
    evaluations.push(parsed ? { source:'gemini', ...parsed } : fallbackEvaluation(item.question, item.answer));
  }
  const score = Math.round(evaluations.reduce((s,e)=>s+e.score,0)/evaluations.length);
  const interview = insert('interviews', { userId: req.user.id, category, difficulty, score, evaluations });
  answers.forEach((a,i)=>insert('interviewAnswers', { userId:req.user.id, interviewId:interview.id, question:a.question, answer:a.answer, evaluation:evaluations[i] }));
  activity(req.user.id, 'interview', `Completed ${category} mock interview (${score}/100)`, 20);
  res.json({ interview });
});

router.get('/aptitude/questions', auth, (req,res)=>{
  const { category, difficulty } = req.query;
  res.json({ questions: aptitudeQuestions.filter(q=>(!category||q.category===category)&&(!difficulty||q.difficulty===difficulty)).map(({answer,explanation,...q})=>q) });
});
router.post('/aptitude/submit', auth, (req,res)=>{
  const answers = req.body.answers || {};
  const ids = Object.keys(answers);
  if (!ids.length) return res.status(400).json({ error:'Answer at least one question.' });
  const results = ids.map(id=>{ const q=aptitudeQuestions.find(x=>x.id===id); return q && { id, correct: Number(answers[id])===q.answer, correctAnswer:q.options[q.answer], explanation:q.explanation }; }).filter(Boolean);
  const correct = results.filter(r=>r.correct).length;
  const attempt = insert('aptitudeAttempts', { userId:req.user.id, total:results.length, correct, accuracy:Math.round(correct/results.length*100), results });
  activity(req.user.id,'aptitude',`Aptitude test: ${correct}/${results.length}`,10);
  res.json({ attempt });
});

router.get('/technical', auth, (req,res)=>{
  const q = String(req.query.search||'').toLowerCase();
  res.json({ topics:[...new Set(technicalQuestions.map(x=>x.topic))], questions:technicalQuestions.filter(x=>!q||`${x.topic} ${x.question}`.toLowerCase().includes(q)) });
});
router.post('/technical/follow-up', auth, async (req,res)=>{
  const ai = await askAI(`Ask one follow-up interview question about: ${req.body.topic} - ${req.body.question}. Return only the question.`);
  res.json({ source: ai?'gemini':'fallback', followUp: ai || `Can you explain ${req.body.topic} with a real project example and mention one common mistake?` });
});

router.get('/coding', auth, (req,res)=>res.json({ problems:codingProblems, completed:db.codingProgress.filter(x=>x.userId===req.user.id&&x.done).map(x=>x.problemId) }));
router.post('/coding/:id/complete', auth, (req,res)=>{
  const problem = codingProblems.find(p=>p.id===req.params.id);
  if (!problem) return res.status(404).json({ error:'Problem not found' });
  if (!db.codingProgress.some(x=>x.userId===req.user.id&&x.problemId===problem.id&&x.done)) {
    insert('codingProgress',{userId:req.user.id,problemId:problem.id,done:true,language:req.body.language||'Python'});
    activity(req.user.id,'coding',`Completed coding problem: ${problem.title}`,15);
  }
  res.json({ ok:true });
});

router.post('/resume/analyze', auth, upload.single('resume'), async (req,res)=>{
  let text = req.body.text || '';
  if (req.file) { try { text = (await pdfParse(req.file.buffer)).text; } catch { return res.status(400).json({ error:'Could not read this PDF. Try another resume PDF.' }); } }
  if (!text || text.trim().length < 80) return res.status(400).json({ error:'Upload a readable PDF resume or paste at least 80 characters of resume text.' });
  const ai = await askAI(`Analyze this student resume for placements. Return JSON only: atsEstimate number, skills array, missingSkills array, strengths array, weaknesses array, suggestions array, improvedSummary string, disclaimer string.\n${text.slice(0,12000)}`);
  let result = null;
  try { result = ai ? { source:'gemini', ...JSON.parse(ai.replace(/```json|```/g,'')) } : null; } catch {}
  result = result || fallbackResume(text);
  const analysis = insert('resumeAnalyses',{userId:req.user.id,...result});
  activity(req.user.id,'resume',`Resume analyzed (${result.atsEstimate}/100 estimate)`,8);
  res.json({ analysis });
});

router.post('/planner', auth, async (req,res)=>{
  const input = req.body || {};
  const ai = await askAI(`Create a 7-day placement study plan JSON only with weeklyGoals array and schedule array of {day,focus,tasks:[{id,title,minutes,done:false}]}. Student: ${JSON.stringify(input)}`);
  let plan = null;
  try { plan = ai ? { source:'gemini', input, ...JSON.parse(ai.replace(/```json|```/g,'')) } : null; } catch {}
  plan = plan || fallbackPlan(input);
  const saved = insert('studyPlans',{userId:req.user.id,...plan});
  activity(req.user.id,'planner','Generated personalised study plan',5);
  res.json({ plan:saved });
});
router.get('/planner', auth, (req,res)=>res.json({ plan:db.studyPlans.filter(x=>x.userId===req.user.id).at(-1)||null }));
router.post('/planner/task', auth, (req,res)=>{
  const plan = db.studyPlans.filter(x=>x.userId===req.user.id).at(-1);
  if (!plan) return res.status(404).json({ error:'Create a study plan first.' });
  for (const day of plan.schedule) for (const task of day.tasks) if (task.id===req.body.taskId) task.done = Boolean(req.body.done);
  if (req.body.done) activity(req.user.id,'planner','Completed a study-plan task',15);
  res.json({ plan });
});

router.get('/companies', auth, (req,res)=>res.json({ companies }));
router.get('/history', auth, (req,res)=>res.json({
  interviews:db.interviews.filter(x=>x.userId===req.user.id),
  aptitude:db.aptitudeAttempts.filter(x=>x.userId===req.user.id),
  resumes:db.resumeAnalyses.filter(x=>x.userId===req.user.id),
  activities:db.activities.filter(x=>x.userId===req.user.id).slice().reverse()
}));

router.use((err,req,res,next)=>res.status(400).json({ error:err.message || 'Request failed' }));
export default router;
