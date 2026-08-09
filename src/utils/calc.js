export function annuityPayment(principal, annualRate, months){
  const r = annualRate/100/12
  if(r===0) return principal/months
  return principal * (r * Math.pow(1+r, months)) / (Math.pow(1+r, months)-1)
}

export function mortgageSchedule(principal, annualRate, months, extra=0){
  const r = annualRate/100/12
  let balance = principal
  const pay = annuityPayment(principal, annualRate, months)
  const rows=[]
  let totalInterest=0
  for(let i=1;i<=months && balance>0.01;i++){
    const interest = balance * r
    let principalPart = pay - interest + extra
    if(principalPart>balance) principalPart = balance
    balance -= principalPart
    totalInterest += interest
    rows.push({
      n:i,
      payment: Math.round((pay+extra)),
      interest: Math.round(interest),
      principal: Math.round(principalPart),
      balance: Math.round(Math.max(balance,0)),
    })
    if(balance<=0) break
  }
  return {payment: Math.round(pay), totalInterest: Math.round(totalInterest), rows}
}

export function formatMoney(n){
  return new Intl.NumberFormat('ru-RU').format(Math.round(n))+' ₽'
}
