import { Routes, Route, Link, NavLink, useLocation, useNavigate } from 'react-router-dom'
import { useAuth } from './context/AuthContext.jsx'
import Landing from './pages/Landing.jsx'
import DownloadPage from './pages/Download.jsx'
import AppDashboard from './pages/AppDashboard.jsx'
import { useState } from 'react'
import { X, Menu, Wallet, Download, LayoutDashboard, ShieldCheck, Sparkles } from 'lucide-react'

function AuthModal({open, onClose, mode, setMode}){
  const {login, register} = useAuth()
  const [name,setName]=useState('')
  const [email,setEmail]=useState('')
  const [password,setPassword]=useState('')
  const [err,setErr]=useState('')
  const navigate=useNavigate()
  if(!open) return null
  const submit=(e)=>{
    e.preventDefault()
    setErr('')
    if(mode==='login'){
      const r=login(email,password)
      if(!r.ok) setErr(r.error)
      else { onClose(); navigate('/app') }
    } else {
      if(!name || !email || !password) { setErr('Заполните все поля'); return }
      const r=register(name,email,password)
      if(!r.ok) setErr(r.error)
      else { onClose(); navigate('/app') }
    }
  }
  return (
    <div className="fixed inset-0 z-[100] bg-black/50 backdrop-blur-sm flex items-center justify-center p-4" onClick={onClose}>
      <div onClick={e=>e.stopPropagation()} className="bg-white rounded-2xl w-full max-w-[420px] shadow-2xl overflow-hidden">
        <div className="px-6 py-5 border-b flex items-center justify-between">
          <div>
            <h3 className="font-bold text-lg leading-none">{mode==='login'?'Вход в Spendly':'Создать аккаунт'}</h3>
            <p className="text-sm text-slate-500 mt-1">{mode==='login'?'С возвращением!':'Начните вести деньги за 30 сек'}</p>
          </div>
          <button onClick={onClose} className="p-2 hover:bg-slate-100 rounded-xl"><X size={18}/></button>
        </div>
        <form onSubmit={submit} className="p-6 space-y-3">
          {mode==='register' && (
            <div>
              <label className="text-sm font-medium">Имя</label>
              <input value={name} onChange={e=>setName(e.target.value)} placeholder="Алексей" className="mt-1 w-full px-3 py-2.5 rounded-xl border bg-slate-50 focus:bg-white outline-none focus:ring-2 focus:ring-violet-500"/>
            </div>
          )}
          <div>
            <label className="text-sm font-medium">Email</label>
            <input value={email} onChange={e=>setEmail(e.target.value)} placeholder="you@mail.ru" className="mt-1 w-full px-3 py-2.5 rounded-xl border bg-slate-50 focus:bg-white outline-none focus:ring-2 focus:ring-violet-500"/>
          </div>
          <div>
            <label className="text-sm font-medium">Пароль</label>
            <input type="password" value={password} onChange={e=>setPassword(e.target.value)} placeholder="••••••••" className="mt-1 w-full px-3 py-2.5 rounded-xl border bg-slate-50 focus:bg-white outline-none focus:ring-2 focus:ring-violet-500"/>
          </div>
          {err && <div className="text-sm text-red-600 bg-red-50 border border-red-200 rounded-xl px-3 py-2">{err}</div>}
          <button type="submit" className="w-full mt-2 bg-violet-600 hover:bg-violet-700 text-white font-semibold py-3 rounded-xl transition">
            {mode==='login'?'Войти →':'Зарегистрироваться'}
          </button>
          <div className="text-center text-sm text-slate-600">
            {mode==='login'? <>Нет аккаунта? <button type="button" onClick={()=>setMode('register')} className="text-violet-600 font-semibold">Регистрация</button></> : <>Уже есть аккаунт? <button type="button" onClick={()=>setMode('login')} className="text-violet-600 font-semibold">Войти</button></>}
          </div>
          <p className="text-[11px] text-slate-400 text-center leading-tight">Демо-режим: данные хранятся локально. Можно войти любым email, если сначала зарегистрируетесь.</p>
        </form>
      </div>
    </div>
  )
}

function TopNav({onAuth}){
  const [mobile,setMobile]=useState(false)
  const {isAuth, user, logout} = useAuth()
  const loc = useLocation()
  const isApp = loc.pathname.startsWith('/app')
  if(isApp) return null
  return (
    <header className="sticky top-0 z-50 bg-white/80 glass border-b border-slate-200">
      <div className="max-w-[1200px] mx-auto px-4 h-[64px] flex items-center justify-between gap-6">
        <Link to="/" className="flex items-center gap-2.5">
          <div className="w-9 h-9 rounded-xl bg-gradient-to-br from-violet-600 to-indigo-600 flex items-center justify-center text-white font-black">S</div>
          <span className="font-extrabold text-[18px] tracking-tight">Spendly</span>
          <span className="hidden sm:inline ml-1 text-xs font-semibold bg-violet-100 text-violet-700 px-2 py-1 rounded-full">100+ функций</span>
        </Link>
        <nav className="hidden md:flex items-center gap-1 text-sm font-medium">
          <NavLink to="/" className={({isActive})=>`px-3 py-2 rounded-xl ${isActive?'bg-slate-900 text-white':'hover:bg-slate-100'}`}>Обзор</NavLink>
          <NavLink to="/app" className={({isActive})=>`px-3 py-2 rounded-xl flex items-center gap-1.5 ${isActive?'bg-slate-900 text-white':'hover:bg-slate-100'}`}><LayoutDashboard size={16}/>Приложение</NavLink>
          <NavLink to="/download" className={({isActive})=>`px-3 py-2 rounded-xl flex items-center gap-1.5 ${isActive?'bg-slate-900 text-white':'hover:bg-slate-100'}`}><Download size={16}/>Скачать</NavLink>
          <a href="#features" className="px-3 py-2 hover:bg-slate-100 rounded-xl">Возможности</a>
          <a href="#pricing" className="px-3 py-2 hover:bg-slate-100 rounded-xl">Тарифы</a>
        </nav>
        <div className="hidden md:flex items-center gap-2">
          {isAuth ? (
            <>
              <span className="text-sm text-slate-600 hidden lg:inline">Привет, <b className="text-slate-900">{user?.name||user?.email}</b></span>
              <Link to="/app" className="px-4 py-2 rounded-xl bg-slate-900 text-white font-semibold text-sm">Кабинет</Link>
              <button onClick={logout} className="px-3 py-2 text-sm hover:bg-slate-100 rounded-xl">Выйти</button>
            </>
          ):(
            <>
              <button onClick={()=>onAuth('login')} className="px-4 py-2 text-sm font-semibold hover:bg-slate-100 rounded-xl">Войти</button>
              <button onClick={()=>onAuth('register')} className="px-4 py-2 rounded-xl bg-violet-600 hover:bg-violet-700 text-white font-semibold text-sm flex items-center gap-1.5"><Sparkles size={16}/>Попробовать бесплатно</button>
            </>
          )}
        </div>
        <button onClick={()=>setMobile(!mobile)} className="md:hidden p-2 hover:bg-slate-100 rounded-xl"><Menu/></button>
      </div>
      {mobile && (
        <div className="md:hidden border-t bg-white px-4 py-4 space-y-2">
          <NavLink to="/" onClick={()=>setMobile(false)} className="block px-3 py-2 rounded-xl hover:bg-slate-100 font-medium">Обзор</NavLink>
          <NavLink to="/app" onClick={()=>setMobile(false)} className="block px-3 py-2 rounded-xl hover:bg-slate-100 font-medium">Приложение</NavLink>
          <NavLink to="/download" onClick={()=>setMobile(false)} className="block px-3 py-2 rounded-xl hover:bg-slate-100 font-medium">Скачать</NavLink>
          {!isAuth ? (
            <div className="flex gap-2 pt-2">
              <button onClick={()=>{setMobile(false);onAuth('login')}} className="flex-1 py-2.5 rounded-xl border font-semibold">Войти</button>
              <button onClick={()=>{setMobile(false);onAuth('register')}} className="flex-1 py-2.5 rounded-xl bg-violet-600 text-white font-semibold">Регистрация</button>
            </div>
          ):(
            <Link to="/app" onClick={()=>setMobile(false)} className="block text-center py-2.5 rounded-xl bg-slate-900 text-white font-semibold">Кабинет</Link>
          )}
        </div>
      )}
    </header>
  )
}

export default function App(){
  const [authOpen,setAuthOpen]=useState(false)
  const [authMode,setAuthMode]=useState('register')
  const openAuth=(m)=>{setAuthMode(m); setAuthOpen(true)}
  return (
    <div className="min-h-screen flex flex-col">
      <TopNav onAuth={openAuth}/>
      <Routes>
        <Route path="/" element={<Landing onAuth={openAuth}/>}/>
        <Route path="/download" element={<DownloadPage onAuth={openAuth}/>}/>
        <Route path="/app/*" element={<AppDashboard onAuth={openAuth}/>}/>
        <Route path="*" element={<div className="p-10 text-center">Страница не найдена. <Link to="/" className="text-violet-600 underline">На главную</Link></div>}/>
      </Routes>
      <AuthModal open={authOpen} onClose={()=>setAuthOpen(false)} mode={authMode} setMode={setAuthMode}/>
    </div>
  )
}
