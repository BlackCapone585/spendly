import { createContext, useContext, useEffect, useState } from 'react'

const AuthCtx = createContext(null)

export function AuthProvider({ children }){
  const [user, setUser] = useState(()=>{
    try{ const raw = localStorage.getItem('spendly_user'); return raw? JSON.parse(raw): null }catch{return null}
  })
  useEffect(()=>{
    if(user) localStorage.setItem('spendly_user', JSON.stringify(user))
    else localStorage.removeItem('spendly_user')
  },[user])

  const login = (email, password) =>{
    // check local users list
    const users = JSON.parse(localStorage.getItem('spendly_users')||'[]')
    const found = users.find(u=> u.email===email && u.password===password)
    if(found){ setUser({email: found.email, name: found.name}); return {ok:true} }
    return {ok:false, error:'Неверный email или пароль'}
  }
  const register = (name,email,password)=>{
    const users = JSON.parse(localStorage.getItem('spendly_users')||'[]')
    if(users.find(u=>u.email===email)) return {ok:false, error:'Пользователь уже существует'}
    users.push({name,email,password})
    localStorage.setItem('spendly_users', JSON.stringify(users))
    setUser({email,name})
    return {ok:true}
  }
  const logout = ()=> setUser(null)

  return <AuthCtx.Provider value={{user, login, register, logout, isAuth: !!user}}>{children}</AuthCtx.Provider>
}
export const useAuth = ()=> useContext(AuthCtx)
