import { createContext, useContext, useEffect, useState } from 'react';
import { api } from '../services/api';
const AuthContext = createContext(null);
export const useAuth = () => useContext(AuthContext);
export function AuthProvider({children}) {
  const [user,setUser] = useState(()=>JSON.parse(localStorage.getItem('placeprep_user')||'null'));
  const save = data => { localStorage.setItem('placeprep_token',data.token); localStorage.setItem('placeprep_user',JSON.stringify(data.user)); setUser(data.user); };
  const login = async body => save(await api('/auth/login',{method:'POST',body}));
  const register = async body => save(await api('/auth/register',{method:'POST',body}));
  const logout = () => { localStorage.removeItem('placeprep_token'); localStorage.removeItem('placeprep_user'); setUser(null); };
  useEffect(()=>{ if(localStorage.getItem('placeprep_token')) api('/auth/me').then(d=>setUser(d.user)).catch(logout); },[]);
  return <AuthContext.Provider value={{user,setUser,login,register,logout}}>{children}</AuthContext.Provider>;
}
