import { useEffect, useMemo, useState } from 'react';
import { CheckCircle2, Search, Sparkles, Timer, Upload } from 'lucide-react';
import { api } from '../services/api';
import { useAuth } from '../context/AuthContext';
import { Loading, PageTitle } from './Dashboard';

function ErrorBox({error}){return error?<p className="mb-5 rounded-2xl bg-red-50 p-4 font-semibold text-red-700">{error}</p>:null;}

export function Interview(){
 const [category,setCategory]=useState('HR'); const [difficulty,setDifficulty]=useState('Beginner');
 const [questions,setQuestions]=useState([]); const [answers,setAnswers]=useState({}); const [index,setIndex]=useState(0);
 const [result,setResult]=useState(null); const [error,setError]=useState(''); const [loading,setLoading]=useState(false);
 const start=async()=>{setLoading(true);setError('');setResult(null);try{const d=await api('/interview/start',{method:'POST',body:{category,difficulty}});setQuestions(d.questions);setAnswers({});setIndex(0);}catch(e){setError(e.message);}finally{setLoading(false);}};
 const submit=async()=>{setLoading(true);setError('');try{const d=await api('/interview/evaluate',{method:'POST',body:{category,difficulty,answers:questions.map(q=>({question:q,answer:answers[q]||''}))}});setResult(d.interview);}catch(e){setError(e.message);}finally{setLoading(false);}};
 return <><PageTitle title="AI Mock Interview" sub="One question at a time, then scored feedback with strengths and improvements."/><ErrorBox error={error}/>
 {!questions.length&&<div className="card grid gap-4 md:grid-cols-3"><div><label className="label">Category</label><select className="input" value={category} onChange={e=>setCategory(e.target.value)}>{['HR','Technical','Coding','Communication'].map(x=><option key={x}>{x}</option>)}</select></div><div><label className="label">Difficulty</label><select className="input" value={difficulty} onChange={e=>setDifficulty(e.target.value)}>{['Beginner','Intermediate','Advanced'].map(x=><option key={x}>{x}</option>)}</select></div><button className="btn self-end" onClick={start} disabled={loading}>{loading?'Preparing…':'Start Interview'}</button></div>}
 {questions.length>0&&!result&&<div className="card"><span className="chip">Question {index+1} of {questions.length}</span><h2 className="mt-5 text-2xl font-black">{questions[index]}</h2><textarea className="input mt-5 min-h-40" placeholder="Type your answer with an example…" value={answers[questions[index]]||''} onChange={e=>setAnswers({...answers,[questions[index]]:e.target.value})}/><div className="mt-5 flex gap-3">{index>0&&<button className="btn2" onClick={()=>setIndex(index-1)}>Previous</button>}{index<questions.length-1?<button className="btn" onClick={()=>setIndex(index+1)}>Next Question</button>:<button className="btn" onClick={submit} disabled={loading}>{loading?'Evaluating…':'Submit for Feedback'}</button>}</div></div>}
 {result&&<div className="card"><h2 className="text-3xl font-black">Interview Score: {result.score}/100</h2>{result.evaluations.map((e,i)=><div key={i} className="mt-5 rounded-3xl bg-slate-50 p-5"><b>Question {i+1}: {e.score}/100</b><p className="mt-2">{e.feedback}</p><p className="mt-2 text-green-700"><b>Strengths:</b> {e.strengths.join(', ')}</p><p className="text-amber-700"><b>Improve:</b> {e.weaknesses.join(', ')}</p><span className="chip mt-3">{e.source}</span></div>)}<button className="btn mt-6" onClick={()=>{setQuestions([]);setResult(null);}}>Practice Again</button></div>}
 </>;
}

export function Aptitude(){
 const [questions,setQuestions]=useState([]); const [answers,setAnswers]=useState({}); const [result,setResult]=useState(null); const [seconds,setSeconds]=useState(600); const [error,setError]=useState('');
 useEffect(()=>{api('/aptitude/questions').then(d=>setQuestions(d.questions)).catch(e=>setError(e.message));},[]);
 useEffect(()=>{const t=setInterval(()=>setSeconds(s=>Math.max(0,s-1)),1000);return()=>clearInterval(t);},[]);
 const submit=async()=>{try{const d=await api('/aptitude/submit',{method:'POST',body:{answers}});setResult(d.attempt);}catch(e){setError(e.message);}};
 if(!questions.length&&!error)return <Loading/>;
 return <><PageTitle title="Aptitude Practice" sub="Quantitative, logical, verbal and data interpretation MCQs."/><ErrorBox error={error}/>
 <div className="card mb-5 flex items-center gap-3 font-black"><Timer/> Time left: {Math.floor(seconds/60)}:{String(seconds%60).padStart(2,'0')}</div>
 <div className="grid gap-5">{questions.map((q,i)=><div className="card" key={q.id}><span className="chip">{q.category} • {q.difficulty}</span><h3 className="mt-4 text-lg font-black">{i+1}. {q.question}</h3><div className="mt-4 grid gap-2 md:grid-cols-2">{q.options.map((o,oi)=><button key={o} onClick={()=>setAnswers({...answers,[q.id]:oi})} className={`rounded-2xl border p-3 text-left font-semibold ${answers[q.id]===oi?'border-violet-600 bg-violet-50':'border-slate-200'}`}>{o}</button>)}</div>{result&&(()=>{const r=result.results.find(x=>x.id===q.id);return r?<p className={`mt-4 rounded-2xl p-3 ${r.correct?'bg-green-50 text-green-800':'bg-red-50 text-red-800'}`}><b>{r.correct?'Correct':'Correct answer: '+r.correctAnswer}</b> — {r.explanation}</p>:null;})()}</div>)}</div>
 <button className="btn mt-6" onClick={submit}>Submit Test</button>{result&&<p className="mt-4 text-xl font-black">Score: {result.correct}/{result.total} ({result.accuracy}%)</p>}
 </>;
}

export function Technical(){
 const [data,setData]=useState({topics:[],questions:[]}); const [search,setSearch]=useState(''); const [open,setOpen]=useState(null); const [follow,setFollow]=useState('');
 useEffect(()=>{api(`/technical?search=${encodeURIComponent(search)}`).then(setData).catch(()=>{});},[search]);
 return <><PageTitle title="Technical Preparation" sub="Topic-wise interview questions with detailed answers."/>
 <div className="relative mb-5"><Search className="absolute left-4 top-4 text-slate-400"/><input className="input !pl-12" placeholder="Search Python, DSA, DBMS, SQL…" value={search} onChange={e=>setSearch(e.target.value)}/></div>
 <div className="mb-5 flex flex-wrap gap-2">{data.topics.map(t=><button key={t} className="chip" onClick={()=>setSearch(t)}>{t}</button>)}</div>
 <div className="grid gap-4">{data.questions.map(q=><div className="card" key={q.id}><span className="chip">{q.topic} • {q.difficulty}</span><h3 className="mt-3 text-lg font-black">{q.question}</h3>{open===q.id&&<p className="mt-3 leading-7 text-slate-600">{q.answer}</p>}<div className="mt-4 flex gap-3"><button className="btn2" onClick={()=>setOpen(open===q.id?null:q.id)}>{open===q.id?'Hide Answer':'Show Answer'}</button><button className="btn" onClick={async()=>{const d=await api('/technical/follow-up',{method:'POST',body:q});setFollow(d.followUp);}}><Sparkles size={17}/> AI Follow-up</button></div></div>)}</div>
 {follow&&<div className="card mt-5"><b>Follow-up question:</b> {follow}</div>}</>;
}

export function Coding(){
 const [problems,setProblems]=useState([]); const [completed,setCompleted]=useState([]); const [open,setOpen]=useState(null); const [language,setLanguage]=useState('Python');
 useEffect(()=>{api('/coding').then(d=>{setProblems(d.problems);setCompleted(d.completed);});},[]);
 const complete=async id=>{await api(`/coding/${id}/complete`,{method:'POST',body:{language}});setCompleted([...new Set([...completed,id])]);};
 return <><PageTitle title="Coding Preparation" sub="Safe practice interface — no arbitrary code execution on the server."/>
 <label className="label">Preferred language</label><select className="input mb-5 max-w-xs" value={language} onChange={e=>setLanguage(e.target.value)}>{['Python','Java','C','C++'].map(x=><option key={x}>{x}</option>)}</select>
 <div className="grid gap-5">{problems.map(p=><div className="card" key={p.id}><div className="flex flex-wrap items-center justify-between gap-3"><h3 className="text-xl font-black">{p.title}</h3><span className="chip">{p.difficulty}</span></div><p className="mt-3">{p.description}</p><p className="mt-3"><b>Sample input:</b> <code>{p.sampleInput}</code><br/><b>Sample output:</b> <code>{p.sampleOutput}</code></p>{open===p.id&&<div className="mt-4 rounded-3xl bg-slate-950 p-5 text-slate-100"><p><b>Hint:</b> {p.hint}</p><p className="mt-3"><b>Solution:</b> {p.solution}</p><p className="mt-3">{p.explanation}</p></div>}<div className="mt-5 flex gap-3"><button className="btn2" onClick={()=>setOpen(open===p.id?null:p.id)}>{open===p.id?'Hide Solution':'Hint & Solution'}</button><button className="btn" disabled={completed.includes(p.id)} onClick={()=>complete(p.id)}><CheckCircle2 size={17}/>{completed.includes(p.id)?'Completed':'Mark Completed'}</button></div></div>)}</div></>;
}

export function Resume(){
 const [file,setFile]=useState(null); const [text,setText]=useState(''); const [result,setResult]=useState(null); const [error,setError]=useState(''); const [loading,setLoading]=useState(false);
 const submit=async()=>{setLoading(true);setError('');try{const form=new FormData();if(file)form.append('resume',file);form.append('text',text);const d=await api('/resume/analyze',{method:'POST',body:form});setResult(d.analysis);}catch(e){setError(e.message);}finally{setLoading(false);}};
 return <><PageTitle title="AI Resume Analyzer" sub="Upload a PDF resume or paste its text. The ATS-style score is an estimate, not a guarantee."/><ErrorBox error={error}/>
 <div className="card"><label className="label">Resume PDF (max 5 MB)</label><input className="input" type="file" accept="application/pdf" onChange={e=>setFile(e.target.files[0])}/><label className="label mt-5">Or paste resume text</label><textarea className="input min-h-40" value={text} onChange={e=>setText(e.target.value)} placeholder="Paste resume text here…"/><button className="btn mt-5" onClick={submit} disabled={loading}><Upload size={17}/>{loading?'Analyzing…':'Analyze Resume'}</button></div>
 {result&&<div className="card mt-6"><h2 className="text-3xl font-black">ATS-style estimate: {result.atsEstimate}/100</h2><p className="mt-2 text-sm text-slate-500">{result.disclaimer}</p><div className="mt-5 grid gap-5 md:grid-cols-2"><div><h3 className="font-black">Skills found</h3><p>{result.skills.join(', ')||'None detected'}</p><h3 className="mt-4 font-black">Missing skills</h3><p>{result.missingSkills.join(', ')}</p></div><div><h3 className="font-black">Strengths</h3><ul className="list-disc pl-5">{result.strengths.map(x=><li key={x}>{x}</li>)}</ul><h3 className="mt-4 font-black">Improve</h3><ul className="list-disc pl-5">{[...result.weaknesses,...result.suggestions].map(x=><li key={x}>{x}</li>)}</ul></div></div><h3 className="mt-6 font-black">Improved professional summary</h3><p className="mt-2 rounded-3xl bg-violet-50 p-5">{result.improvedSummary}</p></div>}
 </>;
}

export function Planner(){
 const [form,setForm]=useState({knowledge:'Beginner',language:'Python',hours:2,target:'TCS / Software Developer',level:'Starting'}); const [plan,setPlan]=useState(null); const [error,setError]=useState('');
 useEffect(()=>{api('/planner').then(d=>setPlan(d.plan));},[]);
 const generate=async()=>{try{const d=await api('/planner',{method:'POST',body:form});setPlan(d.plan);}catch(e){setError(e.message);}};
 const toggle=async task=>{const d=await api('/planner/task',{method:'POST',body:{taskId:task.id,done:!task.done}});setPlan(d.plan);};
 return <><PageTitle title="AI Study Planner" sub="A personalised weekly placement plan with trackable tasks."/><ErrorBox error={error}/>
 <div className="card grid gap-4 md:grid-cols-2">{[['knowledge','Current programming knowledge'],['language','Preferred language'],['target','Target company / role'],['level','Current preparation level']].map(([k,label])=><div key={k}><label className="label">{label}</label><input className="input" value={form[k]} onChange={e=>setForm({...form,[k]:e.target.value})}/></div>)}<div><label className="label">Daily hours</label><input className="input" type="number" min="1" max="10" value={form.hours} onChange={e=>setForm({...form,hours:e.target.value})}/></div><button className="btn self-end" onClick={generate}>Generate My Plan</button></div>
 {plan&&<><div className="card mt-6"><h2 className="text-xl font-black">Weekly goals</h2><ul className="mt-3 list-disc pl-5">{plan.weeklyGoals.map(x=><li key={x}>{x}</li>)}</ul><span className="chip mt-3">{plan.source}</span></div><div className="mt-6 grid gap-4 md:grid-cols-2 xl:grid-cols-3">{plan.schedule.map(day=><div className="card" key={day.day}><h3 className="font-black">{day.day}</h3><p className="text-sm text-slate-500">{day.focus}</p>{day.tasks.map(task=><label key={task.id} className="mt-4 flex cursor-pointer gap-3"><input type="checkbox" checked={task.done} onChange={()=>toggle(task)}/><span className={task.done?'line-through':''}>{task.title} <small>({task.minutes} min)</small></span></label>)}</div>)}</div></>}
 </>;
}

export function Companies(){
 const [companies,setCompanies]=useState([]); const [selected,setSelected]=useState(null);
 useEffect(()=>{api('/companies').then(d=>{setCompanies(d.companies);setSelected(d.companies[0]);});},[]);
 if(!selected)return <Loading/>;
 return <><PageTitle title="Company Preparation" sub="General guidance for popular campus recruiters. Patterns can change."/>
 <div className="mb-5 flex flex-wrap gap-2">{companies.map(c=><button key={c.name} onClick={()=>setSelected(c)} className={`rounded-full px-4 py-2 font-bold ${selected.name===c.name?'bg-violet-600 text-white':'bg-white'}`}>{c.name}</button>)}</div>
 <div className="card"><h2 className="text-3xl font-black">{selected.name}</h2><h3 className="mt-5 font-black">Recruitment stages</h3><ol className="list-decimal pl-5">{selected.stages.map(x=><li key={x}>{x}</li>)}</ol><div className="mt-6 grid gap-4 md:grid-cols-2">{[['Aptitude',selected.aptitude],['Technical',selected.technical],['Coding',selected.coding],['HR Interview',selected.hr]].map(([k,v])=><div key={k} className="rounded-3xl bg-slate-50 p-5"><b>{k}</b><p className="mt-2 text-slate-600">{v}</p></div>)}</div><p className="mt-5 text-sm text-slate-500">{selected.note}</p></div></>;
}

export function Profile(){
 const {user,setUser}=useAuth(); const [form,setForm]=useState({...user,skills:(user.skills||[]).join(', ')}); const [msg,setMsg]=useState('');
 const save=async()=>{const d=await api('/profile',{method:'PUT',body:{...form,skills:form.skills.split(',').map(x=>x.trim()).filter(Boolean)}});setUser(d.user);localStorage.setItem('placeprep_user',JSON.stringify(d.user));setMsg('Profile saved successfully.');};
 return <><PageTitle title="User Profile" sub="Update your branch, skills and placement goal."/>{msg&&<p className="mb-5 rounded-2xl bg-green-50 p-4 font-bold text-green-700">{msg}</p>}
 <div className="card grid gap-4 md:grid-cols-2">{[['name','Name'],['branch','Branch'],['graduationYear','Graduation year'],['goal','Placement goal'],['skills','Skills (comma separated)']].map(([k,label])=><div key={k}><label className="label">{label}</label><input className="input" value={form[k]||''} onChange={e=>setForm({...form,[k]:e.target.value})}/></div>)}<div><label className="label">Email</label><input className="input" value={user.email} disabled/></div></div><button className="btn mt-5" onClick={save}>Save Profile</button></>;
}

export function Analytics(){
 const [history,setHistory]=useState(null);
 useEffect(()=>{api('/history').then(setHistory);},[]);
 if(!history)return <Loading/>;
 return <><PageTitle title="Progress Analytics" sub="Your saved interviews, tests, resume analyses and activity history."/>
 <div className="grid gap-4 md:grid-cols-3">{[['Interviews',history.interviews.length],['Aptitude tests',history.aptitude.length],['Resume analyses',history.resumes.length]].map(([k,v])=><div className="card" key={k}><p className="font-bold text-slate-500">{k}</p><p className="mt-2 text-4xl font-black">{v}</p></div>)}</div>
 <div className="card mt-6"><h2 className="mb-4 text-xl font-black">History</h2>{history.activities.map(a=><div key={a.id} className="border-b border-slate-100 py-3"><b>{a.title}</b><p className="text-sm text-slate-500">{new Date(a.createdAt).toLocaleString()} • {a.minutes} min</p></div>)}</div></>;
}

export function Settings(){
 const [dark,setDark]=useState(localStorage.getItem('placeprep_theme')==='dark');
 const toggle=()=>{const next=!dark;setDark(next);localStorage.setItem('placeprep_theme',next?'dark':'light');document.documentElement.classList.toggle('dark',next);};
 return <><PageTitle title="Settings" sub="Personalise your PlacePrep AI experience."/><div className="card"><h2 className="text-xl font-black">Appearance</h2><p className="mt-2 text-slate-500">Switch between light and dark theme.</p><button className="btn mt-5" onClick={toggle}>{dark?'Use Light Theme':'Use Dark Theme'}</button></div></>;
}
