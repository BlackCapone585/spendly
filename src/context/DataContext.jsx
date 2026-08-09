import { createContext, useContext, useEffect, useState } from 'react'

const defaultAccounts = [
  {id:'acc1', name:'Tinkoff Black', type:'card', balance: 127450, color:'#ffb800', icon:'💳'},
  {id:'acc2', name:'Наличные', type:'cash', balance: 18500, color:'#10b981', icon:'💵'},
  {id:'acc3', name:'Вклад 8.5%', type:'deposit', balance: 500000, color:'#6366f1', icon:'🏦'},
]

const defaultTransactions = [
  {id:'t1', date:'2026-08-08', title:'Пятерочка', category:'Продукты', amount:-3240, account:'acc1', type:'expense'},
  {id:'t2', date:'2026-08-07', title:'Зарплата', category:'Доход', amount:185000, account:'acc1', type:'income'},
  {id:'t3', date:'2026-08-06', title:'Яндекс Плюс', category:'Подписки', amount:-299, account:'acc1', type:'expense'},
  {id:'t4', date:'2026-08-05', title:'Ипотека платеж', category:'Ипотека', amount:-42750, account:'acc1', type:'expense'},
  {id:'t5', date:'2026-08-04', title:'Кофе', category:'Кафе', amount:-450, account:'acc2', type:'expense'},
  {id:'t6', date:'2026-08-03', title:'Фриланс Upwork', category:'Доход', amount:42000, account:'acc1', type:'income'},
  {id:'t7', date:'2026-08-02', title:'Бензин', category:'Авто', amount:-3800, account:'acc1', type:'expense'},
  {id:'t8', date:'2026-08-01', title:'Аренда гаража', category:'Авто', amount:-6000, account:'acc2', type:'expense'},
  {id:'t9', date:'2026-07-30', title:'Ozon', category:'Покупки', amount:-7890, account:'acc1', type:'expense'},
  {id:'t10', date:'2026-07-29', title:'Дивиденды', category:'Инвестиции', amount:12400, account:'acc3', type:'income'},
]

const defaultBudgets = [
  {category:'Продукты', limit:40000, spent:28740},
  {category:'Кафе', limit:8000, spent:6200},
  {category:'Авто', limit:15000, spent:9800},
  {category:'Покупки', limit:25000, spent:18900},
  {category:'Развлечения', limit:12000, spent:4500},
]

const defaultGoals = [
  {id:'g1', title:'Подушка безопасности', target:500000, saved:324000, color:'#6366f1',icon:'🛡️'},
  {id:'g2', title:'Tesla Model 3', target:3500000, saved:890000, color:'#ef4444',icon:'🚗'},
  {id:'g3', title:'Отпуск Бали', target:280000, saved:210000, color:'#06b6d4',icon:'🏝️'},
]

const defaultCredits = [
  {id:'c1', title:'Ипотека', bank:'Сбер', amount:4200000, rate:7.9, term:240, monthly: 34500, paid: 18, type:'mortgage'},
  {id:'c2', title:'Автокредит', bank:'ВТБ', amount:1200000, rate:12.5, term:60, monthly: 26200, paid: 32, type:'auto'},
]

const DataCtx = createContext(null)

function load(key, fallback){
  try{ const v=localStorage.getItem('spendly_'+key); return v? JSON.parse(v): fallback }catch{return fallback}
}

export function DataProvider({children}){
  const [accounts, setAccounts] = useState(()=> load('accounts', defaultAccounts))
  const [transactions, setTransactions] = useState(()=> load('tx', defaultTransactions))
  const [budgets, setBudgets] = useState(()=> load('budgets', defaultBudgets))
  const [goals, setGoals] = useState(()=> load('goals', defaultGoals))
  const [credits, setCredits] = useState(()=> load('credits', defaultCredits))

  useEffect(()=> localStorage.setItem('spendly_accounts', JSON.stringify(accounts)),[accounts])
  useEffect(()=> localStorage.setItem('spendly_tx', JSON.stringify(transactions)),[transactions])
  useEffect(()=> localStorage.setItem('spendly_budgets', JSON.stringify(budgets)),[budgets])
  useEffect(()=> localStorage.setItem('spendly_goals', JSON.stringify(goals)),[goals])
  useEffect(()=> localStorage.setItem('spendly_credits', JSON.stringify(credits)),[credits])

  const addTransaction = (tx)=> setTransactions(prev=> [{...tx, id: 't'+Date.now()}, ...prev])
  const deleteTx = (id)=> setTransactions(prev=> prev.filter(t=>t.id!==id))

  const totalBalance = accounts.reduce((s,a)=>s+a.balance,0)
  const incomeMonth = transactions.filter(t=>t.amount>0).reduce((s,t)=>s+t.amount,0)
  const expenseMonth = transactions.filter(t=>t.amount<0).reduce((s,t)=>s+Math.abs(t.amount),0)

  return <DataCtx.Provider value={{accounts,setAccounts,transactions,addTransaction,deleteTx,budgets,setBudgets,goals,setGoals,credits,setCredits,totalBalance,incomeMonth,expenseMonth}}>{children}</DataCtx.Provider>
}
export const useData = ()=> useContext(DataCtx)
