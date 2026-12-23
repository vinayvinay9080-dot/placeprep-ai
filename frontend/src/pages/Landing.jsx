import { Link } from 'react-router-dom';
import { ArrowRight, Brain, Building2, Code2, FileSearch, GraduationCap, MessageSquare, Sparkles, Target, Timer } from 'lucide-react';
const features=[
 [MessageSquare,'AI Mock Interviews','HR, technical, coding and communication practice with scored feedback.'],
 [Timer,'Aptitude Practice','Timed MCQs with explanations and accuracy tracking.'],
 [Code2,'Coding Preparation','DSA problems with hints, solutions and progress tracking.'],
 [FileSearch,'Resume Analyzer','Skill gaps, strengths and an approximate ATS-style estimate.'],
 [Target,'AI Study Planner','A personalised daily plan based on your time and target role.'],
 [Building2,'Company Preparation','TCS to Google: stages, topics and preparation guidance.']];
export default function Landing(){
 return <div className="min-h-screen bg-[#070b1f] text-white overflow-hidden">
  <div className="absolute inset-0 bg-[radial-gradient(circle_at_20%_10%,#2563eb55,transparent_35%),radial-gradient(circle_at_85%_20%,#7c3aed55,transparent_35%)]"/>
  <header className="relative mx-auto flex max-w-7xl items-center justify-between p-6">
    <div className="flex items-center gap-3 font-black text-xl"><span className="grid h-11 w-11 place-items-center rounded-2xl bg-gradient-to-br from-blue-500 to-violet-600"><GraduationCap/></span>PlacePrep AI</div>
    <div className="flex gap-3"><Link className="btn2" to="/login">Login</Link><Link className="btn" to="/register">Get Started</Link></div>
  </header>
  <main className="relative mx-auto max-w-7xl px-6 pb-20 pt-14 text-center">
    <span className="chip !bg-white/10 !text-blue-200">👑 Built by Vinay • For every engineering student</span>
    <h1 className="mx-auto mt-7 max-w-4xl text-5xl font-black leading-tight md:text-7xl">Your Placement Journey <span className="bg-gradient-to-r from-blue-400 to-violet-400 bg-clip-text text-transparent">Starts Here.</span></h1>
    <p className="mx-auto mt-6 max-w-2xl text-lg text-slate-300">AI mock interviews, aptitude, coding, resume analysis and a personal study planner — one beautiful platform for campus placement success.</p>
    <div className="mt-9 flex flex-wrap justify-center gap-4"><Link className="btn" to="/register">Start Preparing <ArrowRight size={18}/></Link><a className="btn2" href="#features">Explore Features</a></div>
    <div className="mx-auto mt-14 grid max-w-4xl gap-4 rounded-[2rem] border border-white/10 bg-white/5 p-6 text-left backdrop-blur md:grid-cols-3">
      {[['AI Interview Score','Practice → Feedback → Improve'],['Smart Study Plan','Daily tasks that track progress'],['Real Dashboard','Your activity, not fake numbers']].map(x=><div key={x[0]} className="rounded-3xl bg-white/5 p-5"><Sparkles className="text-yellow-300"/><h3 className="mt-3 font-black">{x[0]}</h3><p className="text-sm text-slate-300">{x[1]}</p></div>)}
    </div>
    <section id="features" className="mt-24 text-left"><h2 className="text-center text-4xl font-black">Everything you need to get placed</h2>
      <div className="mt-10 grid gap-5 md:grid-cols-2 lg:grid-cols-3">{features.map(([Icon,title,text])=><div key={title} className="rounded-3xl border border-white/10 bg-white/5 p-6 transition hover:-translate-y-1 hover:bg-white/10"><Icon className="text-blue-300" size={30}/><h3 className="mt-4 text-xl font-black">{title}</h3><p className="mt-2 text-slate-300">{text}</p></div>)}</div>
    </section>
    <section className="mt-24 rounded-[2rem] bg-gradient-to-r from-blue-600 to-violet-600 p-10"><Brain className="mx-auto" size={42}/><h2 className="mt-4 text-3xl font-black">How it works</h2><p className="mx-auto mt-3 max-w-2xl">Create an account → set your goal → practice daily → track analytics → walk into interviews with confidence.</p><Link className="btn2 mt-7" to="/register">Create Free Account</Link></section>
  </main>
  <footer className="relative border-t border-white/10 p-6 text-center text-slate-400">PlacePrep AI • Built by Vinay • B.Tech CSE, CMR University Bangalore</footer>
 </div>;
}
