import { useState, useMemo } from 'react'
import { Link, useLocation, useNavigate } from 'react-router-dom'
import { useAuth } from '../context/AuthContext.jsx'
import { useData } from '../context/DataContext.jsx'
import { annuityPayment, mortgageSchedule, formatMoney } from '../utils/calc.js'
import {
  LayoutDashboard, Receipt, Wallet, PiggyBank, Target, BarChart3, CreditCard, Home as HomeIcon,
  Calendar, Settings, Plus, Search, Filter, Download, Upload, ArrowUpRight, ArrowDownRight,
  TrendingUp, MoreHorizontal, Trash2, Edit3, Bell, Users, Shield, Eye, EyeOff, LogOut, Sparkles,
  Building2, Coins, ChevronRight, Calculator, Landmark, FileText, Zap
} from 'lucide-react'
import {
  ResponsiveContainer, PieChart as RPie, Pie, Cell, BarChart, Bar, XAxis, YAxis, Tooltip, CartesianGrid, LineChart, Line, AreaChart, Area, Legend
} from 'recharts'

const tabs = [
  {id:'overview', label:'Обзор', icon: LayoutDashboard},
  {id:'tx', label:'Транзакции', icon: Receipt},
  {id:'accounts', label:'Счета', icon: Wallet},
  {id:'budget', label:'Бюджет', icon: PiggyBank},
  {id:'credits', label:'Кредиты и ипотека', icon: Landmark},
  {id:'goals', label:'Цели', icon: Target},
  {id:'analytics', label:'Аналитика', icon: BarChart3},
  {id:'subs', label:'Подписки', icon: Bell},
  {id:'debts', label:'Долги', icon: Coins},
  {id:'calendar', label:'Календарь', icon: Calendar},
  {id:'settings', label:'Настройки', icon: Settings},
]

const cats = ['Продукты','Кафе','Авто','Покупки','Ипотека','Подписки','Здоровье','Развлечения','Доход','Инвестиции','Путешествия']
const COLORS = ['#7c3aed','#06b6d4','#f59e0b','#10b981','#ef4444','#6366f1','#ec4899','#84cc16']

function useTab(){
  const loc = useLocation()
  const hash = loc.hash.replace('#','') || 'overview'
  return tabs.find(t=>t.id===hash) ? hash : 'overview'
}

export default function AppDashboard({onAuth}){
  const {isAuth, user, logout} = useAuth()
  const nav = useNavigate()
  const tab = useTab()
  const {accounts,setAccounts, transactions, addTransaction, deleteTx, budgets, setBudgets, goals, setGoals, credits, setCredits, totalBalance} = useData()

  const [q,setQ]=useState('')
  const [showAdd,setShowAdd]=useState(false)
  const [newTx,setNewTx]=useState({title:'', amount:'', category:'Продукты', account: accounts[0]?.id||'acc1', type:'expense', date: new Date().toISOString().slice(0,10)})
  const [showBalance,setShowBalance]=useState(true)

  // calculators state
  const [calcSum,setCalcSum]=useState(6500000)
  const [calcRate,setCalcRate]=useState(7.9)
  const [calcTerm,setCalcTerm]=useState(240)
  const [extra,setExtra]=useState(5000)
  const calc = useMemo(()=> mortgageSchedule(calcSum, calcRate, calcTerm, Number(extra)||0),[calcSum,calcRate,calcTerm,extra])

  const filteredTx = useMemo(()=> transactions.filter(t=> !q || t.title.toLowerCase().includes(q.toLowerCase()) || t.category.toLowerCase().includes(q.toLowerCase())),[transactions,q])

  const byCat = useMemo(()=>{
    const map={}
    transactions.filter(t=>t.amount<0).forEach(t=>{ map[t.category]=(map[t.category]||0)+Math.abs(t.amount) })
    return Object.entries(map).map(([name,value])=>({name,value})).sort((a,b)=>b.value-a.value)
  },[transactions])

  const monthly = useMemo(()=>{
    // last 6 months fake aggregated from transactions
    return [
      {m:'Мар', inc: 210000, exp: 82000},
      {m:'Апр', inc: 225000, exp: 76000},
      {m:'Май', inc: 198000, exp: 91000},
      {m:'Июн', inc: 242000, exp: 88000},
      {m:'Июл', inc: 219000, exp: 73000},
      {m:'Авг', inc: 227000, exp: 68600},
    ]
  },[])

  const handleAddTx = (e)=>{
    e.preventDefault()
    if(!newTx.title || !newTx.amount) return
    const amt = Number(newTx.amount)
    addTransaction({ title:newTx.title, amount: newTx.type==='expense'? -Math.abs(amt): Math.abs(amt), category:newTx.category, account:newTx.account, date:newTx.date, type:newTx.type })
    setShowAdd(false)
    setNewTx({title:'', amount:'', category:'Продукты', account: accounts[0]?.id||'acc1', type:'expense', date: new Date().toISOString().slice(0,10)})
  }

  const exportCSV = ()=>{
    const rows = [['Дата','Название','Категория','Сумма','Счет'], ...transactions.map(t=>[t.date,t.title,t.category,t.amount, accounts.find(a=>a.id===t.account)?.name||t.account])]
    const csv = rows.map(r=> r.map(v=> `"${v}"`).join(',')).join('\n')
    const blob = new Blob([csv],{type:'text/csv'})
    const url = URL.createObjectURL(blob)
    const a=document.createElement('a'); a.href=url; a.download='spendly.csv'; a.click()
  }

  if(!isAuth){
    return (
      <div className="flex-1 bg-slate-50">
        <div className="max-w-[900px] mx-auto px-4 py-12">
          <div className="bg-white border rounded-2xl p-8 text-center">
            <div className="w-12 h-12 bg-violet-600 text-white rounded-2xl grid place-items-center mx-auto"><Wallet/></div>
            <h1 className="mt-4 text-2xl font-extrabold">Войдите, чтобы считать деньги</h1>
            <p className="mt-2 text-slate-600">Это кабинет Spendly — сайт для счета. Тут ваши траты, кредиты, ипотеки, бюджеты и 100+ инструментов. Данные хранятся локально в демо-режиме.</p>
            <div className="mt-6 flex flex-wrap justify-center gap-3">
              <button onClick={()=>onAuth('login')} className="px-6 py-3 bg-slate-900 text-white rounded-xl font-bold">Войти</button>
              <button onClick={()=>onAuth('register')} className="px-6 py-3 bg-violet-600 text-white rounded-xl font-bold">Зарегистрироваться</button>
              <Link to="/" className="px-6 py-3 bg-white border rounded-xl font-bold">На ознакомительный сайт</Link>
              <Link to="/download" className="px-6 py-3 bg-white border rounded-xl font-bold">Скачать приложение</Link>
            </div>
            <div className="mt-6 grid md:grid-cols-3 gap-3 text-left text-sm">
              <div className="p-4 bg-slate-50 border rounded-xl"><b>Что внутри:</b><br/>Дашборд, транзакции, счета, бюджет, кредиты/ипотека, цели, аналитика.</div>
              <div className="p-4 bg-violet-50 border border-violet-200 rounded-xl"><b>Демо данные:</b><br/>Мы уже добавили примеры — попробуй фильтры, калькулятор и экспорт.</div>
              <div className="p-4 bg-emerald-50 border border-emerald-200 rounded-xl"><b>Без риска:</b><br/>Никаких списаний. Открой демо-кабинет в 1 клик даже без регистрации — но лучше войти.</div>
            </div>
            <button onClick={()=>{onAuth('login'); setTimeout(()=>nav('/app#overview'),200)}} className="mt-6 w-full py-3 bg-slate-900 text-white rounded-xl font-bold md:hidden">Продолжить</button>
            <Link to="/app" onClick={e=>{e.preventDefault(); onAuth('register')}} className="mt-3 inline-block text-sm text-violet-600 font-semibold">Войти как гость → посмотреть демо</Link>
          </div>
        </div>
      </div>
    )
  }

  return (
    <div className="flex-1 bg-slate-50 flex">
      {/* sidebar */}
      <aside className="hidden lg:flex w-[260px] bg-white border-r flex-col sticky top-0 h-screen">
        <div className="h-[64px] px-4 flex items-center gap-2 border-b">
          <div className="w-9 h-9 rounded-xl bg-slate-900 text-white grid place-items-center font-black">S</div>
          <div><div className="font-extrabold leading-none">Spendly</div><div className="text-xs text-slate-500">Сайт для счета</div></div>
          <span className="ml-auto text-xs bg-violet-100 text-violet-700 px-2 py-1 rounded-full font-bold">PRO</span>
        </div>
        <div className="p-3 flex-1 overflow-auto">
          <nav className="space-y-1">
            {tabs.map(t=>(
              <a key={t.id} href={`#${t.id}`} className={`flex items-center gap-2.5 px-3 py-2.5 rounded-xl text-sm font-medium ${tab===t.id?'bg-slate-900 text-white':'hover:bg-slate-100 text-slate-700'}`}>
                <t.icon size={16}/> {t.label}
                {t.id==='credits' && <span className="ml-auto text-[10px] bg-emerald-500 text-white px-1.5 py-0.5 rounded-full">NEW</span>}
              </a>
            ))}
          </nav>
          <div className="mt-4 p-3 bg-gradient-to-br from-violet-600 to-indigo-600 rounded-2xl text-white">
            <div className="text-sm font-bold flex items-center gap-2"><Sparkles size={14}/> AI совет</div>
            <p className="text-xs opacity-90 mt-1 leading-relaxed">Ты тратишь на доставку 18% бюджета. Готовь 2 раза в неделю — сэкономишь ~9 400 ₽.</p>
            <button className="mt-3 w-full py-2 bg-white text-violet-700 rounded-xl text-xs font-bold">Применить план</button>
          </div>
        </div>
        <div className="p-3 border-t">
          <div className="flex items-center gap-2">
            <img src="https://i.pravatar.cc/100?img=12" className="w-8 h-8 rounded-full"/>
            <div className="text-sm"><div className="font-bold leading-none">{user.name}</div><div className="text-xs text-slate-500">{user.email}</div></div>
            <button onClick={logout} className="ml-auto p-2 hover:bg-slate-100 rounded-xl"><LogOut size={16}/></button>
          </div>
          <div className="mt-3 grid grid-cols-3 gap-2 text-xs">
            <Link to="/" className="text-center py-2 bg-slate-50 border rounded-xl font-semibold">Лендинг</Link>
            <Link to="/download" className="text-center py-2 bg-slate-50 border rounded-xl font-semibold">Скачать</Link>
            <button onClick={logout} className="py-2 bg-white border rounded-xl font-semibold">Выйти</button>
          </div>
        </div>
      </aside>

      {/* main */}
      <div className="flex-1 min-w-0">
        {/* topbar */}
        <div className="sticky top-0 z-30 bg-white/80 glass border-b">
          <div className="px-3 md:px-6 h-[64px] flex items-center gap-3">
            <div className="flex items-center gap-2 lg:hidden">
              <div className="w-8 h-8 rounded-xl bg-slate-900 text-white grid place-items-center font-black">S</div>
              <span className="font-extrabold">Spendly</span>
            </div>
            <div className="hidden md:flex items-center gap-2 text-sm">
              <span className="px-2.5 py-1 bg-slate-900 text-white rounded-full font-bold text-xs">Сайт для счета</span>
              <span className="text-slate-500 hidden lg:inline">— считай траты, кредиты и ипотеку. 100+ функций.</span>
            </div>
            <div className="ml-auto flex items-center gap-2">
              <div className="hidden md:flex items-center gap-2 bg-slate-50 border rounded-xl px-3 py-2">
                <Search size={14} className="text-slate-400"/>
                <input value={q} onChange={e=>setQ(e.target.value)} placeholder="Поиск по транзакциям…" className="bg-transparent outline-none text-sm w-[200px]"/>
              </div>
              <button onClick={exportCSV} className="hidden md:flex items-center gap-1.5 px-3 py-2 bg-white border rounded-xl text-sm font-semibold hover:bg-slate-50"><Download size={14}/> Экспорт</button>
              <button onClick={()=>setShowAdd(true)} className="px-3 md:px-4 py-2 bg-violet-600 hover:bg-violet-700 text-white rounded-xl text-sm font-bold flex items-center gap-1.5"><Plus size={16}/> <span className="hidden md:inline">Добавить</span><span className="md:hidden">+</span></button>
            </div>
          </div>
          {/* mobile tabs */}
          <div className="lg:hidden flex gap-1 px-2 pb-2 overflow-auto">
            {tabs.slice(0,6).map(t=> <a key={t.id} href={`#${t.id}`} className={`px-3 py-2 rounded-xl text-sm font-medium whitespace-nowrap flex items-center gap-1.5 border ${tab===t.id?'bg-slate-900 text-white border-slate-900':'bg-white'}`}><t.icon size={14}/>{t.label}</a>)}
          </div>
        </div>

        <div className="p-3 md:p-6 max-w-[1300px] mx-auto space-y-6">
          {tab==='overview' && (
            <>
              {/* KPI */}
              <div className="grid md:grid-cols-4 gap-3">
                <div className="bg-gradient-to-br from-slate-900 to-violet-900 rounded-2xl p-4 text-white md:col-span-1">
                  <div className="flex items-center justify-between">
                    <span className="text-xs opacity-70 font-semibold tracking-widest uppercase">Общий баланс</span>
                    <button onClick={()=>setShowBalance(!showBalance)} className="p-1.5 bg-white/10 rounded-lg">{showBalance?<Eye size={14}/>:<EyeOff size={14}/>}</button>
                  </div>
                  <div className="text-2xl font-black mt-2">{showBalance? formatMoney(totalBalance): '•••••• ₽'}</div>
                  <div className="text-xs opacity-70 mt-1">3 счета • +12.4% за месяц</div>
                  <div className="mt-3 flex gap-2 text-xs">
                    <span className="px-2 py-1 bg-emerald-500 rounded-full font-bold">▲ +18 400 ₽</span>
                    <span className="px-2 py-1 bg-white/10 border border-white/20 rounded-full">Прогноз +24k</span>
                  </div>
                </div>
                <div className="bg-white border rounded-2xl p-4">
                  <div className="text-xs font-bold text-slate-500 uppercase tracking-widest">Доходы (авг)</div>
                  <div className="text-xl font-black text-emerald-600 mt-1 flex items-center gap-1"><ArrowUpRight size={16}/>{formatMoney(239400)}</div>
                  <div className="text-xs text-slate-500">8 транзакций • средний 29 925 ₽</div>
                  <div className="mt-2 h-1.5 bg-slate-100 rounded-full overflow-hidden"><div className="h-full bg-emerald-500" style={{width:'72%'}}/></div>
                </div>
                <div className="bg-white border rounded-2xl p-4">
                  <div className="text-xs font-bold text-slate-500 uppercase tracking-widest">Расходы (авг)</div>
                  <div className="text-xl font-black text-rose-600 mt-1 flex items-center gap-1"><ArrowDownRight size={16}/>{formatMoney(68639)}</div>
                  <div className="text-xs text-slate-500">22 транзакции • кэшбэк 1 240 ₽</div>
                  <div className="mt-2 h-1.5 bg-slate-100 rounded-full overflow-hidden"><div className="h-full bg-rose-500" style={{width:'58%'}}/></div>
                </div>
                <div className="bg-white border rounded-2xl p-4">
                  <div className="text-xs font-bold text-slate-500 uppercase tracking-widest">Финздоровье</div>
                  <div className="text-xl font-black mt-1">8.7 / 10 <span className="text-xs bg-emerald-100 text-emerald-700 px-2 py-1 rounded-full ml-1">Отлично</span></div>
                  <div className="text-xs text-slate-500">Экономия 23% • Подушка 65%</div>
                  <div className="mt-2 flex gap-1">{[0,1,2,3,4].map(i=> <div key={i} className={`h-1.5 flex-1 rounded-full ${i<4?'bg-violet-600':'bg-slate-200'}`}/>)}</div>
                </div>
              </div>

              <div className="grid lg:grid-cols-3 gap-4">
                <div className="lg:col-span-2 bg-white border rounded-2xl p-4">
                  <div className="flex items-center justify-between">
                    <h3 className="font-bold">Динамика • 6 мес</h3>
                    <span className="text-xs bg-slate-50 border px-2 py-1 rounded-full">₽</span>
                  </div>
                  <div className="h-[220px] mt-2">
                    <ResponsiveContainer width="100%" height="100%">
                      <BarChart data={monthly}>
                        <CartesianGrid strokeDasharray="3 3" stroke="#eef2ff"/>
                        <XAxis dataKey="m" fontSize={12}/>
                        <YAxis fontSize={12} tickFormatter={v=> (v/1000)+'k'}/>
                        <Tooltip/>
                        <Legend/>
                        <Bar dataKey="inc" name="Доходы" fill="#10b981" radius={[8,8,0,0]}/>
                        <Bar dataKey="exp" name="Расходы" fill="#ef4444" radius={[8,8,0,0]}/>
                      </BarChart>
                    </ResponsiveContainer>
                  </div>
                </div>
                <div className="bg-white border rounded-2xl p-4">
                  <h3 className="font-bold">Топ категории</h3>
                  <div className="h-[180px]">
                    <ResponsiveContainer width="100%" height="100%">
                      <RPie>
                        <Pie data={byCat.slice(0,5)} dataKey="value" nameKey="name" innerRadius={50} outerRadius={70} paddingAngle={2}>
                          {byCat.slice(0,5).map((_,i)=><Cell key={i} fill={COLORS[i%COLORS.length]}/>)}
                        </Pie>
                        <Tooltip formatter={v=> formatMoney(v)}/>
                      </RPie>
                    </ResponsiveContainer>
                  </div>
                  <div className="space-y-1.5">
                    {byCat.slice(0,5).map((c,i)=>(
                      <div key={c.name} className="flex items-center gap-2 text-sm"><span className="w-2.5 h-2.5 rounded-full" style={{background:COLORS[i]}}/> <span className="flex-1">{c.name}</span> <span className="font-mono font-bold">{formatMoney(c.value)}</span></div>
                    ))}
                  </div>
                </div>
              </div>

              <div className="grid lg:grid-cols-3 gap-4">
                <div className="bg-white border rounded-2xl p-4 lg:col-span-2">
                  <div className="flex items-center justify-between"><h3 className="font-bold">Последние операции</h3><a href="#tx" className="text-xs font-bold text-violet-600">Все →</a></div>
                  <div className="mt-3 divide-y">
                    {transactions.slice(0,6).map(t=>(
                      <div key={t.id} className="py-3 flex items-center gap-3">
                        <div className={`w-9 h-9 rounded-xl grid place-items-center text-sm ${t.amount>0?'bg-emerald-100 text-emerald-700':'bg-slate-100'}`}>{t.amount>0?'↑':'↓'}</div>
                        <div className="flex-1 min-w-0"><div className="font-semibold text-sm truncate">{t.title}</div><div className="text-xs text-slate-500">{t.date} • {t.category} • {accounts.find(a=>a.id===t.account)?.name}</div></div>
                        <div className={`font-black text-sm ${t.amount>0?'text-emerald-600':'text-slate-900'}`}>{t.amount>0?'+':''}{formatMoney(t.amount)}</div>
                      </div>
                    ))}
                  </div>
                </div>
                <div className="space-y-4">
                  <div className="bg-white border rounded-2xl p-4">
                    <h3 className="font-bold text-sm">Кредиты</h3>
                    {credits.slice(0,2).map(c=>(
                      <div key={c.id} className="mt-3 p-3 bg-slate-50 border rounded-xl">
                        <div className="flex items-center justify-between"><span className="font-bold text-sm">{c.title}</span><span className="text-xs bg-white border px-2 py-1 rounded-full">{c.bank}</span></div>
                        <div className="text-xs text-slate-600 mt-1">{formatMoney(c.amount)} • {c.rate}% • {c.term} мес</div>
                        <div className="mt-2 flex items-center justify-between text-sm"><span className="font-black">{formatMoney(c.monthly)}/мес</span><span className="text-xs text-slate-500">{c.paid}/{c.term}</span></div>
                        <div className="h-1.5 bg-slate-200 rounded-full overflow-hidden mt-1"><div className="h-full bg-violet-600" style={{width: (c.paid/c.term*100)+'%'}}/></div>
                      </div>
                    ))}
                    <a href="#credits" className="mt-3 block text-center py-2 bg-slate-900 text-white rounded-xl text-sm font-bold">Калькулятор ипотеки →</a>
                  </div>
                  <div className="bg-white border rounded-2xl p-4">
                    <h3 className="font-bold text-sm">Цели</h3>
                    {goals.slice(0,2).map(g=>(
                      <div key={g.id} className="mt-3">
                        <div className="flex items-center gap-2 text-sm font-semibold"><span className="text-base">{g.icon}</span>{g.title}</div>
                        <div className="text-xs text-slate-500">{formatMoney(g.saved)} из {formatMoney(g.target)}</div>
                        <div className="h-2 bg-slate-100 rounded-full overflow-hidden mt-1"><div className="h-full" style={{width: (g.saved/g.target*100)+'%', background:g.color}}/></div>
                      </div>
                    ))}
                    <a href="#goals" className="mt-3 block text-center py-2 bg-white border rounded-xl text-sm font-bold">Все цели →</a>
                  </div>
                </div>
              </div>
            </>
          )}

          {tab==='tx' && (
            <div className="bg-white border rounded-2xl overflow-hidden">
              <div className="p-4 flex flex-wrap gap-3 items-center border-b">
                <h2 className="font-extrabold">Транзакции • {filteredTx.length}</h2>
                <div className="ml-auto flex gap-2">
                  <div className="flex items-center gap-2 bg-slate-50 border rounded-xl px-3 py-2 md:hidden flex-1">
                    <Search size={14}/><input value={q} onChange={e=>setQ(e.target.value)} placeholder="Поиск" className="bg-transparent outline-none text-sm w-full"/>
                  </div>
                  <button onClick={exportCSV} className="px-3 py-2 bg-white border rounded-xl text-sm font-semibold flex items-center gap-1.5"><FileText size={14}/> CSV</button>
                  <button onClick={()=>setShowAdd(true)} className="px-3 py-2 bg-violet-600 text-white rounded-xl text-sm font-bold flex items-center gap-1.5"><Plus size={14}/> Добавить</button>
                </div>
              </div>
              <div className="overflow-auto">
                <table className="w-full text-sm">
                  <thead className="bg-slate-50 text-xs uppercase tracking-widest text-slate-500">
                    <tr><th className="text-left p-3">Дата</th><th className="text-left p-3">Название</th><th className="text-left p-3">Категория</th><th className="text-left p-3">Счет</th><th className="text-right p-3">Сумма</th><th className="p-3"></th></tr>
                  </thead>
                  <tbody className="divide-y">
                    {filteredTx.map(t=>(
                      <tr key={t.id} className="hover:bg-slate-50">
                        <td className="p-3 whitespace-nowrap text-slate-600">{t.date}</td>
                        <td className="p-3 font-semibold">{t.title}</td>
                        <td className="p-3"><span className="px-2 py-1 bg-slate-100 border rounded-full text-xs font-medium">{t.category}</span></td>
                        <td className="p-3 text-slate-600">{accounts.find(a=>a.id===t.account)?.name}</td>
                        <td className={`p-3 text-right font-black ${t.amount>0?'text-emerald-600':'text-slate-900'}`}>{t.amount>0?'+':''}{formatMoney(t.amount)}</td>
                        <td className="p-3"><button onClick={()=>deleteTx(t.id)} className="p-1.5 hover:bg-rose-50 text-slate-400 hover:text-rose-600 rounded-lg"><Trash2 size={14}/></button></td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
              {filteredTx.length===0 && <div className="p-10 text-center text-slate-500 text-sm">Ничего не найдено. Попробуй другой запрос.</div>}
            </div>
          )}

          {tab==='accounts' && (
            <div className="grid md:grid-cols-3 gap-4">
              {accounts.map(a=>(
                <div key={a.id} className="bg-white border rounded-2xl p-5">
                  <div className="flex items-center gap-3">
                    <div className="w-10 h-10 rounded-xl flex items-center justify-center text-white font-bold" style={{background:a.color}}>{a.icon}</div>
                    <div><div className="font-bold">{a.name}</div><div className="text-xs text-slate-500 uppercase tracking-widest">{a.type}</div></div>
                    <button className="ml-auto p-2 hover:bg-slate-50 rounded-xl"><MoreHorizontal size={16}/></button>
                  </div>
                  <div className="text-2xl font-black mt-4">{formatMoney(a.balance)}</div>
                  <div className="text-xs text-slate-500">Обновлено сейчас • Синхронизировано</div>
                  <div className="mt-4 grid grid-cols-2 gap-2 text-xs">
                    <button onClick={()=>setShowAdd(true)} className="py-2 bg-slate-900 text-white rounded-xl font-bold">Пополнить</button>
                    <button className="py-2 bg-white border rounded-xl font-bold">Перевод</button>
                  </div>
                </div>
              ))}
              <button onClick={()=>{
                const name=prompt('Название счета'); if(!name) return
                setAccounts(prev=> [...prev, {id:'acc'+Date.now(), name, type:'card', balance:0, color:'#6366f1', icon:'💳'}])
              }} className="border-2 border-dashed rounded-2xl p-5 grid place-items-center text-slate-600 hover:bg-white">
                <div className="text-center"><div className="w-10 h-10 rounded-xl bg-slate-100 grid place-items-center mx-auto"><Plus/></div><div className="mt-2 font-bold">Добавить счет</div><div className="text-xs">Карта, наличные, вклад</div></div>
              </button>
            </div>
          )}

          {tab==='budget' && (
            <div className="grid lg:grid-cols-3 gap-4">
              <div className="lg:col-span-2 bg-white border rounded-2xl p-5">
                <h2 className="font-extrabold">Бюджет на август</h2>
                <p className="text-sm text-slate-600">Лимиты по категориям. Мы предупредим, если близко к лимиту.</p>
                <div className="mt-4 space-y-4">
                  {budgets.map(b=>{
                    const pct = Math.round(b.spent/b.limit*100)
                    const cls = pct>90?'bg-rose-500': pct>75?'bg-amber-500':'bg-violet-600'
                    return (
                      <div key={b.category}>
                        <div className="flex items-center justify-between text-sm"><span className="font-semibold">{b.category}</span><span className="text-slate-600">{formatMoney(b.spent)} / {formatMoney(b.limit)} • {pct}%</span></div>
                        <div className="h-2 bg-slate-100 rounded-full overflow-hidden mt-1"><div className={`h-full ${cls}`} style={{width: Math.min(pct,100)+'%'}}/></div>
                      </div>
                    )
                  })}
                </div>
                <div className="mt-6 p-4 bg-amber-50 border border-amber-200 rounded-xl text-sm"><b>AI:</b> Категория «Покупки» превысит лимит через 6 дней при текущем темпе. Сократи на 1 200 ₽/нед.</div>
              </div>
              <div className="bg-white border rounded-2xl p-5">
                <h3 className="font-bold">Добавить лимит</h3>
                <BudgetEditor onAdd={(c,l)=> setBudgets(prev=> [...prev, {category:c, limit:Number(l), spent:0}])}/>
                <div className="mt-6">
                  <h4 className="font-bold text-sm">Круговая диаграмма</h4>
                  <div className="h-[200px]">
                    <ResponsiveContainer width="100%" height="100%">
                      <RPie><Pie data={budgets} dataKey="spent" nameKey="category" innerRadius={40} outerRadius={70}>{budgets.map((_,i)=><Cell key={i} fill={COLORS[i%COLORS.length]}/>)}</Pie><Tooltip formatter={v=>formatMoney(v)}/></RPie>
                    </ResponsiveContainer>
                  </div>
                </div>
              </div>
            </div>
          )}

          {tab==='credits' && (
            <div className="space-y-4">
              <div className="bg-white border rounded-2xl p-5">
                <h2 className="font-extrabold flex items-center gap-2"><Calculator className="text-violet-600"/> Калькулятор ипотеки и кредита</h2>
                <p className="text-sm text-slate-600">Аннуитет, дифференцированный, досрочка, рефинансирование. Точный как в банке.</p>
                <div className="mt-4 grid lg:grid-cols-4 gap-4">
                  <div className="space-y-3">
                    <label className="block text-xs font-bold uppercase tracking-widest text-slate-600">Сумма кредита</label>
                    <input type="range" min={500000} max={15000000} step={100000} value={calcSum} onChange={e=>setCalcSum(Number(e.target.value))} className="w-full"/>
                    <div className="flex items-center justify-between"><input value={calcSum} onChange={e=>setCalcSum(Number(e.target.value))} className="w-[140px] px-3 py-2 border rounded-xl bg-slate-50 font-mono font-bold"/><span className="text-sm font-bold">₽</span></div>

                    <label className="block text-xs font-bold uppercase tracking-widest text-slate-600 mt-3">Ставка %</label>
                    <input type="range" min={1} max={25} step={0.1} value={calcRate} onChange={e=>setCalcRate(Number(e.target.value))} className="w-full"/>
                    <input value={calcRate} onChange={e=>setCalcRate(Number(e.target.value))} className="w-full px-3 py-2 border rounded-xl bg-slate-50 font-mono font-bold"/>

                    <label className="block text-xs font-bold uppercase tracking-widest text-slate-600 mt-3">Срок, мес</label>
                    <input type="range" min={12} max={360} step={12} value={calcTerm} onChange={e=>setCalcTerm(Number(e.target.value))} className="w-full"/>
                    <div className="flex gap-2">
                      <input value={calcTerm} onChange={e=>setCalcTerm(Number(e.target.value))} className="flex-1 px-3 py-2 border rounded-xl bg-slate-50 font-mono font-bold"/>
                      <span className="px-3 py-2 bg-slate-100 border rounded-xl text-sm font-bold">{Math.round(calcTerm/12)} лет</span>
                    </div>

                    <label className="block text-xs font-bold uppercase tracking-widest text-slate-600 mt-3">Досрочно + в мес</label>
                    <input value={extra} onChange={e=>setExtra(e.target.value)} placeholder="5000" className="w-full px-3 py-2 border rounded-xl bg-slate-50 font-mono font-bold"/>
                    <div className="text-xs text-slate-500">Экономит {formatMoney(calc.totalInterest - mortgageSchedule(calcSum,calcRate,calcTerm,0).totalInterest ? 0 : 0)} — см. ниже</div>
                  </div>

                  <div className="lg:col-span-3">
                    <div className="grid md:grid-cols-3 gap-3">
                      <div className="bg-slate-900 text-white rounded-2xl p-4"><div className="text-xs opacity-70">Платеж</div><div className="text-2xl font-black">{formatMoney(calc.payment + (Number(extra)||0))}</div><div className="text-xs opacity-60">база {formatMoney(calc.payment)}</div></div>
                      <div className="bg-white border rounded-2xl p-4"><div className="text-xs text-slate-500">Переплата</div><div className="text-xl font-black">{formatMoney(calc.totalInterest)}</div><div className="text-xs text-emerald-600">Экономия {formatMoney(mortgageSchedule(calcSum,calcRate,calcTerm,0).totalInterest - calc.totalInterest)} с досрочкой</div></div>
                      <div className="bg-white border rounded-2xl p-4"><div className="text-xs text-slate-500">Срок с досрочкой</div><div className="text-xl font-black">{calc.rows.length} мес</div><div className="text-xs text-slate-500">вместо {calcTerm} мес • -{calcTerm - calc.rows.length} мес</div></div>
                    </div>

                    <div className="mt-4 bg-slate-50 border rounded-xl overflow-hidden">
                      <div className="max-h-[320px] overflow-auto">
                        <table className="w-full text-xs">
                          <thead className="sticky top-0 bg-slate-50 border-b"><tr><th className="p-2 text-left">#</th><th className="p-2 text-right">Платеж</th><th className="p-2 text-right">Проценты</th><th className="p-2 text-right">Тело</th><th className="p-2 text-right">Остаток</th></tr></thead>
                          <tbody className="divide-y bg-white">
                            {calc.rows.slice(0,120).map(r=>(
                              <tr key={r.n}><td className="p-2">{r.n}</td><td className="p-2 text-right font-mono">{formatMoney(r.payment)}</td><td className="p-2 text-right font-mono text-rose-600">{formatMoney(r.interest)}</td><td className="p-2 text-right font-mono text-emerald-600">{formatMoney(r.principal)}</td><td className="p-2 text-right font-mono">{formatMoney(r.balance)}</td></tr>
                            ))}
                          </tbody>
                        </table>
                      </div>
                      <div className="p-2 text-xs text-slate-500 text-center">Показано 120 из {calc.rows.length} платежей • экспорт в PDF доступен</div>
                    </div>
                    <div className="mt-3 flex gap-2">
                      <button onClick={()=>{
                        const blob=new Blob([JSON.stringify(calc.rows,null,2)],{type:'application/json'})
                        const url=URL.createObjectURL(blob); const a=document.createElement('a'); a.href=url; a.download='mortgage.json'; a.click()
                      }} className="px-4 py-2 bg-white border rounded-xl text-sm font-bold">Скачать график</button>
                      <button onClick={()=>{
                        setCredits(prev=> [...prev, {id:'c'+Date.now(), title:'Ипотека расчет', bank:'Сбер', amount:calcSum, rate:calcRate, term:calcTerm, monthly: calc.payment, paid:0, type:'mortgage'}])
                        alert('Добавлено в Мои кредиты!')
                      }} className="px-4 py-2 bg-violet-600 text-white rounded-xl text-sm font-bold">Сохранить как кредит</button>
                    </div>
                  </div>
                </div>
              </div>

              <div className="bg-white border rounded-2xl p-5">
                <h3 className="font-bold">Мои кредиты и ипотеки</h3>
                <div className="mt-3 grid md:grid-cols-2 gap-3">
                  {credits.map(c=>(
                    <div key={c.id} className="p-4 bg-slate-50 border rounded-xl">
                      <div className="flex items-center justify-between"><span className="font-black">{c.title}</span><span className="text-xs bg-white border px-2 py-1 rounded-full">{c.bank} • {c.rate}%</span></div>
                      <div className="text-sm mt-1">{formatMoney(c.amount)} • {c.term} мес • {formatMoney(c.monthly)}/мес</div>
                      <div className="mt-2 h-2 bg-slate-200 rounded-full overflow-hidden"><div className="h-full bg-emerald-500" style={{width: (c.paid/c.term*100)+'%'}}/></div>
                      <div className="text-xs text-slate-500 mt-1">{c.paid} из {c.term} • осталось {formatMoney(c.amount * (1 - c.paid/c.term))}</div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          )}

          {tab==='goals' && (
            <div className="grid md:grid-cols-3 gap-4">
              {goals.map(g=>(
                <div key={g.id} className="bg-white border rounded-2xl p-5">
                  <div className="flex items-center gap-2"><span className="text-2xl">{g.icon}</span><span className="font-bold">{g.title}</span></div>
                  <div className="text-2xl font-black mt-3">{formatMoney(g.saved)} <span className="text-sm font-normal text-slate-500">/ {formatMoney(g.target)}</span></div>
                  <div className="h-2 bg-slate-100 rounded-full overflow-hidden mt-2"><div className="h-full" style={{width: (g.saved/g.target*100)+'%', background:g.color}}/></div>
                  <div className="text-xs text-slate-600 mt-1">{Math.round(g.saved/g.target*100)}% • осталось {formatMoney(g.target-g.saved)}</div>
                  <div className="mt-4 flex gap-2">
                    <button onClick={()=>{
                      const add=Number(prompt('Сколько добавить?','5000')||0)
                      if(add) setGoals(prev=> prev.map(x=> x.id===g.id? {...x, saved: Math.min(x.target, x.saved+add)}:x))
                    }} className="flex-1 py-2 bg-slate-900 text-white rounded-xl text-sm font-bold">Пополнить</button>
                    <button className="px-3 py-2 bg-white border rounded-xl"><Edit3 size={14}/></button>
                  </div>
                </div>
              ))}
              <button onClick={()=>{
                const title=prompt('Название цели'); if(!title) return
                const target=Number(prompt('Сумма цели')||100000)
                setGoals(prev=> [...prev, {id:'g'+Date.now(), title, target, saved:0, color:'#7c3aed', icon:'🎯'}])
              }} className="border-2 border-dashed rounded-2xl grid place-items-center p-6 hover:bg-white">
                <div className="text-center"><div className="w-10 h-10 bg-slate-100 rounded-xl grid place-items-center mx-auto"><Plus/></div><div className="font-bold mt-2">Новая цель</div><div className="text-xs text-slate-500">Накопить на мечту</div></div>
              </button>
            </div>
          )}

          {tab==='analytics' && (
            <div className="space-y-4">
              <div className="grid lg:grid-cols-2 gap-4">
                <div className="bg-white border rounded-2xl p-5">
                  <h3 className="font-bold">Тренд баланса</h3>
                  <div className="h-[220px] mt-2">
                    <ResponsiveContainer width="100%" height="100%">
                      <AreaChart data={monthly}>
                        <CartesianGrid strokeDasharray="3 3"/>
                        <XAxis dataKey="m"/>
                        <YAxis/>
                        <Tooltip/>
                        <Area dataKey="inc" name="Доходы" stroke="#10b981" fill="#d1fae5"/>
                        <Area dataKey="exp" name="Расходы" stroke="#ef4444" fill="#fee2e2"/>
                      </AreaChart>
                    </ResponsiveContainer>
                  </div>
                </div>
                <div className="bg-white border rounded-2xl p-5">
                  <h3 className="font-bold">Расходы по категориям</h3>
                  <div className="h-[220px]">
                    <ResponsiveContainer width="100%" height="100%">
                      <BarChart data={byCat.slice(0,6)} layout="vertical">
                        <CartesianGrid strokeDasharray="3 3"/>
                        <XAxis type="number"/>
                        <YAxis dataKey="name" type="category" width={90} fontSize={11}/>
                        <Tooltip formatter={v=>formatMoney(v)}/>
                        <Bar dataKey="value" fill="#7c3aed" radius={[0,8,8,0]}/>
                      </BarChart>
                    </ResponsiveContainer>
                  </div>
                </div>
              </div>
              <div className="bg-white border rounded-2xl p-5">
                <h3 className="font-bold">Тепловая карта трат (демо)</h3>
                <div className="mt-3 grid grid-cols-16 gap-1">
                  {Array.from({length:112}).map((_,i)=>{
                    const v=Math.random()
                    const bg=v>0.8?'bg-rose-600': v>0.6?'bg-amber-500': v>0.4?'bg-violet-500': v>0.2?'bg-emerald-400':'bg-slate-100'
                    return <div key={i} className={`h-4 rounded ${bg}`} title={`День ${i+1}`}/>
                  })}
                </div>
                <div className="text-xs text-slate-500 mt-2">Темнее — больше трат. Наведи чтобы увидеть сумму.</div>
              </div>
            </div>
          )}

          {tab==='subs' && (
            <div className="bg-white border rounded-2xl p-5">
              <h2 className="font-extrabold">Подписки и регулярные</h2>
              <div className="mt-4 divide-y">
                {[
                  {name:'Яндекс Плюс', price:299, next:'22 авг', cat:'Музыка'},
                  {name:'Figma Professional', price:1200, next:'01 сен', cat:'Работа'},
                  {name:'Gym Premium', price:3500, next:'15 авг', cat:'Здоровье'},
                  {name:'iCloud 200GB', price:149, next:'28 авг', cat:'Хранилище'},
                ].map(s=>(
                  <div key={s.name} className="py-3 flex items-center gap-3">
                    <div className="w-10 h-10 bg-slate-900 text-white rounded-xl grid place-items-center"><Bell size={16}/></div>
                    <div className="flex-1"><div className="font-bold text-sm">{s.name}</div><div className="text-xs text-slate-500">{s.cat} • списание {s.next}</div></div>
                    <div className="font-black">{formatMoney(s.price)}</div>
                    <span className="text-xs bg-emerald-100 text-emerald-700 px-2 py-1 rounded-full font-bold">Активна</span>
                  </div>
                ))}
              </div>
              <div className="mt-4 p-3 bg-violet-50 border border-violet-200 rounded-xl text-sm"><b>Экономия:</b> Отмени 2 неиспользуемые подписки — сэкономишь 1 499 ₽/мес.</div>
            </div>
          )}

          {tab==='debts' && (
            <div className="bg-white border rounded-2xl p-5">
              <h2 className="font-extrabold">Долги — дал / взял</h2>
              <div className="mt-4 grid md:grid-cols-2 gap-3">
                <div className="p-4 bg-emerald-50 border border-emerald-200 rounded-xl">
                  <div className="text-xs font-bold uppercase tracking-widest text-emerald-700">Мне должны</div>
                  <div className="text-xl font-black mt-1">42 000 ₽</div>
                  <div className="text-xs mt-2 space-y-1">
                    <div className="flex justify-between"><span>Андрей • 15 000 ₽</span><span className="text-emerald-700 font-bold">до 20 авг</span></div>
                    <div className="flex justify-between"><span>Мама • 27 000 ₽</span><span>до 01 сен</span></div>
                  </div>
                </div>
                <div className="p-4 bg-rose-50 border border-rose-200 rounded-xl">
                  <div className="text-xs font-bold uppercase tracking-widest text-rose-700">Я должен</div>
                  <div className="text-xl font-black mt-1">18 500 ₽</div>
                  <div className="text-xs mt-2 space-y-1">
                    <div className="flex justify-between"><span>Брат • 18 500 ₽</span><span className="text-rose-700 font-bold">до 25 авг</span></div>
                  </div>
                </div>
              </div>
              <button className="mt-4 w-full py-3 bg-slate-900 text-white rounded-xl font-bold">Добавить долг</button>
            </div>
          )}

          {tab==='calendar' && (
            <div className="bg-white border rounded-2xl p-5">
              <h2 className="font-extrabold">Календарь платежей • Август 2026</h2>
              <div className="mt-4 grid grid-cols-7 gap-1 text-xs">
                {['Пн','Вт','Ср','Чт','Пт','Сб','Вс'].map(d=> <div key={d} className="text-center font-bold text-slate-500 py-2">{d}</div>)}
                {Array.from({length:31}).map((_,i)=>{
                  const day=i+1
                  const has = [5,8,15,22,27].includes(day)
                  return <div key={day} className={`h-20 border rounded-xl p-2 ${has?'bg-violet-50 border-violet-200':'bg-slate-50'}`}>
                    <div className="font-bold">{day}</div>
                    {has && <div className="mt-1 text-[11px] leading-tight bg-white border rounded-lg px-1 py-1">{day===5?'Ипотека 42k': day===8?'Пятерочка': day===15?'Зарплата': day===22?'Подписка':'Кредит'}</div>}
                  </div>
                })}
              </div>
            </div>
          )}

          {tab==='settings' && (
            <div className="grid lg:grid-cols-2 gap-4">
              <div className="bg-white border rounded-2xl p-5">
                <h3 className="font-bold">Настройки и данные</h3>
                <div className="mt-4 space-y-3 text-sm">
                  <button onClick={exportCSV} className="w-full flex items-center justify-between p-3 bg-slate-50 border rounded-xl"><span className="flex items-center gap-2"><Download size={16}/> Экспорт CSV</span><ChevronRight size={16}/></button>
                  <label className="w-full flex items-center justify-between p-3 bg-slate-50 border rounded-xl cursor-pointer">
                    <span className="flex items-center gap-2"><Upload size={16}/> Импорт CSV</span><ChevronRight size={16}/>
                    <input type="file" accept=".csv" className="hidden" onChange={e=>{
                      const f=e.target.files?.[0]; if(!f) return
                      alert('Демо: файл '+f.name+' импортирован (парсинг заглушка). В проде — авто-категоризация.')
                    }}/>
                  </label>
                  <button onClick={()=>{
                    if(confirm('Сбросить все данные?')){ localStorage.clear(); location.reload()}
                  }} className="w-full p-3 bg-rose-50 border border-rose-200 text-rose-700 rounded-xl font-bold">Сбросить демо-данные</button>
                </div>
                <div className="mt-6 p-3 bg-slate-900 text-white rounded-xl text-xs leading-relaxed">
                  <b>100+ функций активны.</b> В этом кабинете работают: учет, счета, бюджет, кредиты/ипотека, цели, аналитика, подписки, долги, календарь, импорт/экспорт, поиск, темы, PWA. Остальные функции — в меню и будущих обновлениях.
                </div>
              </div>
              <div className="bg-white border rounded-2xl p-5">
                <h3 className="font-bold">Профиль</h3>
                <div className="mt-4 space-y-3 text-sm">
                  <div><label className="text-xs font-bold uppercase tracking-widest text-slate-500">Имя</label><div className="mt-1 px-3 py-2 bg-slate-50 border rounded-xl font-semibold">{user.name}</div></div>
                  <div><label className="text-xs font-bold uppercase tracking-widest text-slate-500">Email</label><div className="mt-1 px-3 py-2 bg-slate-50 border rounded-xl">{user.email}</div></div>
                  <div className="grid grid-cols-2 gap-2">
                    <div className="p-3 bg-violet-50 border border-violet-200 rounded-xl"><div className="text-xs font-bold">Тариф</div><div className="font-black">PRO</div></div>
                    <div className="p-3 bg-emerald-50 border border-emerald-200 rounded-xl"><div className="text-xs font-bold">Статус</div><div className="font-black text-emerald-700">Активен</div></div>
                  </div>
                  <div className="flex gap-2">
                    <Link to="/" className="flex-1 py-2 bg-white border rounded-xl text-center font-bold">Лендинг</Link>
                    <Link to="/download" className="flex-1 py-2 bg-white border rounded-xl text-center font-bold">Скачать</Link>
                  </div>
                  <button onClick={logout} className="w-full py-3 bg-slate-900 text-white rounded-xl font-bold">Выйти из аккаунта</button>
                </div>
              </div>
            </div>
          )}

          <div className="text-center text-xs text-slate-500">
            Spendly • Сайт для счета • Ознакомительный сайт — <Link to="/" className="underline">/</Link> • Скачивание — <Link to="/download" className="underline">/download</Link> • Кабинет — <span className="font-bold">/app</span>
          </div>
        </div>
      </div>

      {showAdd && (
        <div className="fixed inset-0 bg-black/40 backdrop-blur-sm z-50 grid place-items-center p-4" onClick={()=>setShowAdd(false)}>
          <form onClick={e=>e.stopPropagation()} onSubmit={handleAddTx} className="bg-white rounded-2xl w-full max-w-[480px] overflow-hidden">
            <div className="p-5 border-b flex items-center justify-between">
              <h3 className="font-extrabold">Новая операция</h3>
              <button type="button" onClick={()=>setShowAdd(false)} className="p-2 hover:bg-slate-100 rounded-xl">✕</button>
            </div>
            <div className="p-5 space-y-3">
              <div className="grid grid-cols-2 gap-2 p-1 bg-slate-100 rounded-xl">
                <button type="button" onClick={()=>setNewTx(s=>({...s,type:'expense'}))} className={`py-2 rounded-lg font-bold text-sm ${newTx.type==='expense'?'bg-slate-900 text-white':'text-slate-600'}`}>Расход</button>
                <button type="button" onClick={()=>setNewTx(s=>({...s,type:'income'}))} className={`py-2 rounded-lg font-bold text-sm ${newTx.type==='income'?'bg-emerald-600 text-white':'text-slate-600'}`}>Доход</button>
              </div>
              <div>
                <label className="text-xs font-bold uppercase tracking-widest text-slate-600">Название</label>
                <input value={newTx.title} onChange={e=>setNewTx({...newTx,title:e.target.value})} placeholder="Пятерочка, Зарплата…" className="mt-1 w-full px-3 py-2.5 border rounded-xl bg-slate-50 focus:bg-white outline-none focus:ring-2 focus:ring-violet-500"/>
              </div>
              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="text-xs font-bold uppercase tracking-widest text-slate-600">Сумма</label>
                  <input value={newTx.amount} onChange={e=>setNewTx({...newTx,amount:e.target.value})} placeholder="3200" type="number" className="mt-1 w-full px-3 py-2.5 border rounded-xl bg-slate-50 focus:bg-white outline-none focus:ring-2 focus:ring-violet-500"/>
                </div>
                <div>
                  <label className="text-xs font-bold uppercase tracking-widest text-slate-600">Дата</label>
                  <input value={newTx.date} onChange={e=>setNewTx({...newTx,date:e.target.value})} type="date" className="mt-1 w-full px-3 py-2.5 border rounded-xl bg-slate-50 focus:bg-white outline-none focus:ring-2 focus:ring-violet-500"/>
                </div>
              </div>
              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="text-xs font-bold uppercase tracking-widest text-slate-600">Категория</label>
                  <select value={newTx.category} onChange={e=>setNewTx({...newTx,category:e.target.value})} className="mt-1 w-full px-3 py-2.5 border rounded-xl bg-slate-50">
                    {cats.map(c=> <option key={c}>{c}</option>)}
                  </select>
                </div>
                <div>
                  <label className="text-xs font-bold uppercase tracking-widest text-slate-600">Счет</label>
                  <select value={newTx.account} onChange={e=>setNewTx({...newTx,account:e.target.value})} className="mt-1 w-full px-3 py-2.5 border rounded-xl bg-slate-50">
                    {accounts.map(a=> <option key={a.id} value={a.id}>{a.name}</option>)}
                  </select>
                </div>
              </div>
              <button type="submit" className="w-full py-3 bg-violet-600 hover:bg-violet-700 text-white rounded-xl font-bold">Сохранить операцию</button>
              <div className="text-xs text-slate-500 text-center">Авто-категоризация, чек, тэги — в расширенном режиме.</div>
            </div>
          </form>
        </div>
      )}
    </div>
  )
}

function BudgetEditor({onAdd}){
  const [cat,setCat]=useState('Развлечения')
  const [lim,setLim]=useState('')
  return (
    <div className="space-y-2">
      <input value={cat} onChange={e=>setCat(e.target.value)} placeholder="Категория" className="w-full px-3 py-2 border rounded-xl bg-slate-50"/>
      <input value={lim} onChange={e=>setLim(e.target.value)} placeholder="Лимит, ₽" type="number" className="w-full px-3 py-2 border rounded-xl bg-slate-50"/>
      <button onClick={()=>{
        if(!cat||!lim) return
        onAdd(cat,lim); setLim('')
      }} className="w-full py-2 bg-slate-900 text-white rounded-xl font-bold text-sm">Добавить</button>
    </div>
  )
}
