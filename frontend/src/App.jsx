import { Navigate, NavLink, Route, Routes, useNavigate } from 'react-router-dom';
import { BarChart3, Brain, Building2, Code2, FileSearch, GraduationCap, LayoutDashboard, LogOut, MessageSquare, Settings as SettingsIcon, Target, Timer, User } from 'lucide-react';
import Landing from './pages/Landing';
import Auth from './pages/Auth';
import Dashboard from './pages/Dashboard';
import { Analytics, Aptitude, Coding, Companies, Interview, Planner, Profile, Resume, Settings, Technical } from './pages/Modules';
import { useAuth } from './context/AuthContext';

const links=[
 ['/dashboard','Dashboard',LayoutDashboard],['/interview','AI Mock Interview',MessageSquare],['/aptitude','Aptitude',Timer],
 ['/technical','Technical Prep',Brain],['/coding','Coding Practice',Code2],['/resume','Resume Analyzer',FileSearch],
 ['/planner','Study Planner',Target],['/companies','Companies',Building2],['/analytics','Analytics',BarChart3],
 ['/profile','Profile',User],['/settings','Settings',SettingsIcon]
];
function Layout({children}){
 const {user,logout}=useAuth(); const nav=useNavigate();
 if(!user)return <Navigate to="/login"/>;
 return <div className="min-h-screen bg-gradient-to-br from-indigo-50 via-white to-violet-50 dark:bg-slate-950">
  <aside className="fixed inset-y-0 left-0 z-20 hidden w-72 flex-col bg-[#070b1f] p-5 text-white lg:flex">
   <div className="flex items-center gap-3 font-black text-xl"><span className="grid h-11 w-11 place-items-center rounded-2xl bg-gradient-to-br from-blue-500 to-violet-600"><GraduationCap/></span>PlacePrep AI</div>
   <p className="mt-2 text-xs text-slate-400">👑 Built by Vinay</p>
   <nav className="mt-8 flex-1 space-y-1 overflow-y-auto">{links.map(([to,label,Icon])=><NavLink key={to} to={to} className={({isActive})=>`navlink ${isActive?'active':''}`}><Icon size={19}/>{label}</NavLink>)}</nav>
   <div className="rounded-3xl bg-white/5 p-4"><b>{user.name}</b><p className="truncate text-sm text-slate-400">{user.email}</p><button className="mt-3 flex items-center gap-2 font-bold text-red-300" onClick={()=>{logout();nav('/');}}><LogOut size={17}/> Logout</button></div>
  </aside>
  <header className="sticky top-0 z-10 flex items-center justify-between bg-white/80 p-4 backdrop-blur lg:hidden"><b>🎓 PlacePrep AI</b><button className="font-bold text-red-600" onClick={()=>{logout();nav('/');}}>Logout</button></header>
  <nav className="flex gap-2 overflow-x-auto p-4 lg:hidden">{links.map(([to,label])=><NavLink key={to} to={to} className={({isActive})=>`whitespace-nowrap rounded-full px-4 py-2 font-bold ${isActive?'bg-violet-600 text-white':'bg-white'}`}>{label}</NavLink>)}</nav>
  <main className="mx-auto max-w-7xl p-5 lg:ml-72 lg:p-10">{children}</main>
 </div>;
}
const wrap = element => <Layout>{element}</Layout>;
export default function App(){
 return <Routes>
  <Route path="/" element={<Landing/>}/><Route path="/login" element={<Auth mode="login"/>}/><Route path="/register" element={<Auth mode="register"/>}/>
  <Route path="/dashboard" element={wrap(<Dashboard/>)}/><Route path="/interview" element={wrap(<Interview/>)}/>
  <Route path="/aptitude" element={wrap(<Aptitude/>)}/><Route path="/technical" element={wrap(<Technical/>)}/>
  <Route path="/coding" element={wrap(<Coding/>)}/><Route path="/resume" element={wrap(<Resume/>)}/>
  <Route path="/planner" element={wrap(<Planner/>)}/><Route path="/companies" element={wrap(<Companies/>)}/>
  <Route path="/analytics" element={wrap(<Analytics/>)}/><Route path="/profile" element={wrap(<Profile/>)}/>
  <Route path="/settings" element={wrap(<Settings/>)}/><Route path="*" element={<Navigate to="/"/>}/>
 </Routes>;
}
