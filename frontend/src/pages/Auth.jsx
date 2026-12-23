import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { GraduationCap } from 'lucide-react';
import { useAuth } from '../context/AuthContext';
export default function Auth({mode}){
 const [form,setForm]=useState({name:'',email:'',password:''}); const [error,setError]=useState(''); const [loading,setLoading]=useState(false);
 const {login,register}=useAuth(); const nav=useNavigate();
 const submit=async e=>{e.preventDefault();setLoading(true);setError('');try{mode==='register'?await register(form):await login(form);nav('/dashboard');}catch(err){setError(err.message);}finally{setLoading(false);}};
 const demo=async()=>{setLoading(true);try{await login({email:'demo@placeprep.ai',password:'demo1234'});nav('/dashboard');}catch(err){setError(err.message);}finally{setLoading(false);}};
 return <div className="grid min-h-screen place-items-center bg-[#070b1f] p-5 text-white">
  <form onSubmit={submit} className="w-full max-w-md rounded-[2rem] border border-white/10 bg-white/5 p-8 backdrop-blur">
   <Link to="/" className="flex items-center gap-3 font-black text-xl"><span className="grid h-11 w-11 place-items-center rounded-2xl bg-gradient-to-br from-blue-500 to-violet-600"><GraduationCap/></span>PlacePrep AI</Link>
   <h1 className="mt-8 text-3xl font-black">{mode==='register'?'Create your account':'Welcome back'}</h1>
   <p className="mt-2 text-slate-300">Your AI-powered companion for placement success.</p>
   {error&&<p className="mt-5 rounded-2xl bg-red-500/15 p-3 text-red-200">{error}</p>}
   {mode==='register'&&<><label className="label mt-6 !text-slate-300">Name</label><input className="input" required value={form.name} onChange={e=>setForm({...form,name:e.target.value})} placeholder="Vinay"/></>}
   <label className="label mt-5 !text-slate-300">Email</label><input className="input" type="email" required value={form.email} onChange={e=>setForm({...form,email:e.target.value})} placeholder="you@example.com"/>
   <label className="label mt-5 !text-slate-300">Password</label><input className="input" type="password" required minLength="6" value={form.password} onChange={e=>setForm({...form,password:e.target.value})} placeholder="Minimum 6 characters"/>
   <button className="btn mt-7 w-full" disabled={loading}>{loading?'Please wait…':mode==='register'?'Create Account':'Login'}</button>
   <button type="button" onClick={demo} className="btn2 mt-3 w-full">Try Demo Account</button>
   <p className="mt-5 text-center text-sm text-slate-300">{mode==='register'?'Already have an account?':'New here?'} <Link className="font-bold text-blue-300" to={mode==='register'?'/login':'/register'}>{mode==='register'?'Login':'Register'}</Link></p>
  </form></div>;
}
