import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { Bar, BarChart, CartesianGrid, ResponsiveContainer, Tooltip, XAxis, YAxis } from 'recharts';
import { Brain, Code2, FileSearch, MessageSquare, Target, Timer } from 'lucide-react';
import { api } from '../services/api';
import { useAuth } from '../context/AuthContext';
export function PageTitle({title,sub}){return <div className="mb-7"><h1 className="text-3xl font-black md:text-4xl">{title}</h1><p className="mt-2 text-slate-500">{sub}</p></div>;}
export function Loading(){return <div className="card animate-pulse">Loading your preparation data…</div>;}
export default function Dashboard(){
 const {user}=useAuth(); const [data,setData]=useState(null); const [error,setError]=useState('');
 useEffect(()=>{api('/dashboard').then(setData).catch(e=>setError(e.message));},[]);
 if(error)return <div className="card text-red-600">{error}</div>; if(!data)return <Loading/>;
 const s=data.stats;
 const cards=[['Preparation Hours',s.preparationHours],['Mock Interviews',s.mockInterviews],['Avg Interview Score',`${s.averageInterviewScore}/100`],['Aptitude Accuracy',`${s.aptitudeAccuracy}%`],['Coding Completed',s.codingCompleted],['Study Plan Progress',`${s.studyPlanProgress}%`]];
 const actions=[[MessageSquare,'AI Mock Interview','/interview'],[Timer,'Aptitude Test','/aptitude'],[Code2,'Coding Practice','/coding'],[FileSearch,'Resume Analyzer','/resume'],[Target,'Study Planner','/planner'],[Brain,'Technical Prep','/technical']];
 return <><PageTitle title={`Hello, ${user.name} 👋`} sub="Your real preparation activity, saved from every practice session."/>
  <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-3">{cards.map(([k,v])=><div className="card" key={k}><p className="text-sm font-bold text-slate-500">{k}</p><p className="mt-2 text-4xl font-black">{v}</p></div>)}</div>
  <div className="mt-6 grid gap-6 xl:grid-cols-5">
   <div className="card xl:col-span-3"><h2 className="mb-4 text-xl font-black">Weekly activity (minutes)</h2><div className="h-72"><ResponsiveContainer><BarChart data={data.weekly}><CartesianGrid strokeDasharray="3 3"/><XAxis dataKey="day"/><YAxis/><Tooltip/><Bar dataKey="minutes" fill="#7c3aed" radius={[8,8,0,0]}/></BarChart></ResponsiveContainer></div></div>
   <div className="card xl:col-span-2"><h2 className="mb-4 text-xl font-black">Recent activity</h2>{data.recentActivities.length?data.recentActivities.map(a=><div key={a.id} className="border-b border-slate-100 py-3"><b>{a.title}</b><p className="text-sm text-slate-500">{new Date(a.createdAt).toLocaleString()}</p></div>):<p className="text-slate-500">No activity yet. Start your first practice below.</p>}</div>
  </div>
  <h2 className="mb-4 mt-8 text-2xl font-black">Continue preparing</h2>
  <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-3">{actions.map(([Icon,title,to])=><Link key={to} to={to} className="card flex items-center gap-4 transition hover:-translate-y-1"><span className="grid h-12 w-12 place-items-center rounded-2xl bg-violet-100 text-violet-700"><Icon/></span><b>{title}</b></Link>)}</div>
 </>;
}
