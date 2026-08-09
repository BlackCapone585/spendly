import { Link } from 'react-router-dom'
import { Check, Shield, Zap, PieChart, CreditCard, Home, Target, ArrowRight, Star, Users, Lock, Smartphone, Globe, BarChart3, Wallet, TrendingUp, FileText, Bell, Sparkles, Calculator, Landmark, Coins, PiggyBank, Receipt, Calendar, Search, Languages, Building2, GraduationCap } from 'lucide-react'
import { useState } from 'react'

const features = [
  {icon: Wallet, title:'Учет расходов и доходов', desc:'Категории, тэги, заметки, фото чеков, split-транзакции. Авто-категоризация и правила.'},
  {icon: CreditCard, title:'Кредиты и рассрочки', desc:'Аннуитет / дифференцированный, досрочное погашение, переплата и график.'},
  {icon: Home, title:'Ипотека', desc:'Калькулятор, налоговые вычеты, рефинансирование, сравнение банков.'},
  {icon: PiggyBank, title:'Бюджеты', desc:'Месяц / год, лимиты по категориям, уведомления о превышении.'},
  {icon: Target, title:'Цели и копилки', desc:'Прогресс, автопополнение, прогноз достижения.'},
  {icon: PieChart, title:'Аналитика 360°', desc:'Графики, тепловая карта, тренды, сравнение периодов, годовой отчет.'},
  {icon: Bell, title:'Подписки и регулярные', desc:'Трекер подписок, напоминания, календарь платежей.'},
  {icon: Landmark, title:'Счета и кошельки', desc:'Карты, наличные, вклады, переводы, комиссии, мультивалютность.'},
  {icon: TrendingUp, title:'Инвестиции', desc:'Портфель: акции, облигации, крипта, дивиденды, доходность.'},
  {icon: Shield, title:'Долги', desc:'Дал / взял, должники, график возврата.'},
  {icon: FileText, title:'Импорт/Экспорт', desc:'CSV / XLS / PDF, резервное копирование, синхронизация.'},
  {icon: Search, title:'Поиск и фильтры', desc:'Умный поиск, шаблоны, дублирование, прикрепление файлов.'},
]

const allFeaturesList = [
 "Учет доходов","Учет расходов","Категории и подкатегории","Тэги","Заметки и чеки","Кошельки и счета","Наличные и карты","Вклады и депозиты",
 "Кредиты потреб.","Ипотека + график","Автокредит","Рассрочки","Калькулятор ипотеки","Калькулятор кредита","Досрочное погашение","Рефинансирование",
 "Бюджет месяц/год","Лимиты по категориям","Уведомления","Планирование","Цели накоплений","Копилка","Прогресс целей","Импорт CSV","Экспорт PDF/XLS",
 "OCR чеков","Регулярные платежи","Трекер подписок","Напоминания","Календарь платежей","Графики","Тренды","Тепловая карта","Аналитика категорий",
 "Топ трат","Средний чек","Кэшбэк и скидки","Долги дал/взял","Должники","Мультивалютность","Конвертация и ЦБ курсы","Инфляция","Портфель инвестиций",
 "Акции/Облигации/Крипта","Дивиденды","Доходность","Налоговый вычет","Авто-категоризация","Правила","Поиск и фильтры","Прикрепление файлов","Шаблоны транзакций",
 "Split транзакции","Переводы между счетами","Комиссии","Семейный доступ","Совместный бюджет","Роли","Push/email уведомления","Темная тема","PWA и оффлайн",
 "Биометрия и 2FA","PIN","Резервное копирование","Синхронизация","Виджеты","Голосовой ввод","Telegram бот","Интеграция банков","СБП и QR","Анализ подписок",
 "AI рекомендации","Прогноз баланса","Скор финздоровья","Детские/авто/путешествия","Недвижимость и ремонт","Здоровье/образование","Питомцы/хобби","Благотворительность",
 "Налоги ИП","Фриланс доходы","Сравнение год к году","Годовой отчет"
]

export default function Landing({onAuth}){
  const [filter,setFilter]=useState('')
  const filtered = allFeaturesList.filter(f=> f.toLowerCase().includes(filter.toLowerCase()))
  return (
    <div className="flex-1 bg-white">
      {/* hero */}
      <section className="relative overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-b from-violet-50 via-white to-white" />
        <div className="absolute -top-24 -right-24 w-[600px] h-[600px] bg-violet-200 rounded-full blur-[120px] opacity-40"/>
        <div className="absolute -bottom-24 -left-24 w-[600px] h-[600px] bg-indigo-200 rounded-full blur-[120px] opacity-30"/>
        <div className="relative max-w-[1200px] mx-auto px-4 py-10 md:py-16 grid lg:grid-cols-2 gap-8 md:gap-12 items-center">
          <div>
            <div className="inline-flex items-center gap-2 text-xs font-semibold bg-slate-900 text-white px-3 py-1.5 rounded-full">
              <span className="w-2 h-2 bg-emerald-400 rounded-full animate-pulse"/> Новинка: AI-анализ трат • Spendly 3.0
            </div>
            <h1 className="mt-4 text-[32px] md:text-[52px] font-extrabold leading-[0.95] tracking-tight">
              Управляй <span className="bg-gradient-to-r from-violet-600 to-indigo-600 bg-clip-text text-transparent">деньгами</span> как профи
            </h1>
            <p className="mt-4 text-slate-600 text-[15px] md:text-[17px] leading-relaxed max-w-[560px]">
              Траты, кредиты, ипотека — в одном месте. 100+ функций для семьи и бизнеса. Регистрация за 15 секунд, импорт из банков, работа оффлайн.
            </p>
            <div className="mt-6 flex flex-wrap gap-3">
              <button onClick={()=>onAuth('register')} className="px-6 py-3.5 rounded-2xl bg-violet-600 hover:bg-violet-700 text-white font-bold flex items-center gap-2 shadow-lg shadow-violet-200">
                Начать бесплатно <ArrowRight size={18}/>
              </button>
              <Link to="/app" className="px-6 py-3.5 rounded-2xl bg-white border font-semibold flex items-center gap-2 hover:bg-slate-50">
                <span className="w-2 h-2 bg-emerald-500 rounded-full"/> Демо-кабинет
              </Link>
            </div>
            <div className="mt-6 flex items-center gap-4 text-sm">
              <div className="flex -space-x-2">
                {[1,2,3,4].map(i=> <img key={i} src={`https://i.pravatar.cc/100?img=${i+10}`} className="w-8 h-8 rounded-full border-2 border-white"/>)}
              </div>
              <div>
                <div className="flex items-center gap-1 text-amber-500"><Star size={14} fill="currentColor"/><Star size={14} fill="currentColor"/><Star size={14} fill="currentColor"/><Star size={14} fill="currentColor"/><Star size={14} fill="currentColor"/><span className="text-slate-900 font-bold ml-1">4.9/5</span></div>
                <div className="text-slate-500 text-xs">2 847 отзывов • уже 63k пользователей</div>
              </div>
            </div>
            <div className="mt-6 flex flex-wrap gap-2 text-xs">
              <span className="px-3 py-1.5 bg-slate-900 text-white rounded-full flex items-center gap-1.5"><Lock size={12}/> Банковский уровень шифрования</span>
              <span className="px-3 py-1.5 bg-white border rounded-full">Без рекламы</span>
              <span className="px-3 py-1.5 bg-white border rounded-full">Работает оффлайн</span>
            </div>
          </div>

          {/* mock dashboard preview */}
          <div className="relative lg:h-[540px]">
            <div className="relative bg-slate-900 rounded-[28px] p-3 shadow-2xl">
              <div className="bg-white rounded-[18px] overflow-hidden">
                <div className="h-10 bg-slate-50 border-b flex items-center px-4 gap-2">
                  <div className="flex gap-1.5"><span className="w-3 h-3 rounded-full bg-red-400"/><span className="w-3 h-3 rounded-full bg-yellow-400"/><span className="w-3 h-3 rounded-full bg-green-400"/></div>
                  <div className="ml-4 flex-1 max-w-[420px] bg-white border rounded-full px-3 py-1 text-xs text-slate-400 flex items-center gap-2"><Search size={12}/> app.spendly.ru — Траты • Кредиты • Ипотека</div>
                </div>
                <div className="p-4 grid grid-cols-3 gap-3">
                  <div className="col-span-3 grid grid-cols-3 gap-3">
                    <div className="bg-gradient-to-br from-violet-600 to-indigo-600 rounded-2xl p-4 text-white"><div className="text-xs opacity-80">Баланс</div><div className="text-xl font-extrabold">646 950 ₽</div><div className="text-xs opacity-75 mt-1">+12.4% к прошлому мес</div></div>
                    <div className="bg-emerald-50 border border-emerald-200 rounded-2xl p-4"><div className="text-xs text-emerald-700 font-semibold">Доходы</div><div className="text-lg font-extrabold text-emerald-700">239 400 ₽</div><div className="text-xs text-emerald-600">8 транзакций</div></div>
                    <div className="bg-rose-50 border border-rose-200 rounded-2xl p-4"><div className="text-xs text-rose-700 font-semibold">Расходы</div><div className="text-lg font-extrabold text-rose-700">68 639 ₽</div><div className="text-xs text-rose-600">22 категории</div></div>
                  </div>
                  <div className="col-span-2 bg-slate-50 rounded-2xl p-3">
                    <div className="text-xs font-bold">Расходы по категориям</div>
                    <div className="mt-2 space-y-2">
                      {[
                        {n:'Продукты', v:68, c:'bg-violet-600'},
                        {n:'Ипотека', v:52, c:'bg-indigo-600'},
                        {n:'Авто', v:34, c:'bg-sky-500'},
                      ].map(r=>(
                        <div key={r.n} className="flex items-center gap-2 text-xs">
                          <span className="w-16">{r.n}</span>
                          <div className="flex-1 h-2 bg-slate-200 rounded-full overflow-hidden"><div className={`h-full ${r.c}`} style={{width:r.v+'%'}}/></div>
                          <span className="font-mono font-bold">{r.v}%</span>
                        </div>
                      ))}
                    </div>
                  </div>
                  <div className="bg-slate-900 text-white rounded-2xl p-3">
                    <div className="text-xs font-bold flex items-center gap-1"><Calculator size={12}/> Ипотека</div>
                    <div className="text-[11px] opacity-70 mt-1">Сбер • 7.9% • 240 мес</div>
                    <div className="text-lg font-black mt-1">34 500 ₽</div>
                    <div className="text-[11px] opacity-60">осталось 222 платежа</div>
                    <div className="mt-2 h-1.5 bg-white/20 rounded-full overflow-hidden"><div className="h-full bg-emerald-400" style={{width:'18%'}}/></div>
                  </div>
                  <div className="col-span-3 grid grid-cols-4 gap-2 text-[11px]">
                    {[
                      {k:'Бюджет', v:'71% израсходовано', c:'bg-amber-100 text-amber-700'},
                      {k:'Цель', v:'Бали 75%', c:'bg-cyan-100 text-cyan-700'},
                      {k:'Подписки', v:'4 активные', c:'bg-violet-100 text-violet-700'},
                      {k:'Долги', v:'1 долг', c:'bg-rose-100 text-rose-700'},
                    ].map(x=> <div key={x.k} className={`rounded-xl px-2 py-2 font-semibold ${x.c}`}><div className="opacity-70 text-[10px]">{x.k}</div>{x.v}</div>)}
                  </div>
                </div>
                <div className="px-4 pb-4 flex gap-2">
                  <div className="flex-1 h-8 bg-slate-900 rounded-xl flex items-center justify-center text-white text-xs font-bold">+ Добавить трату</div>
                  <div className="flex-1 h-8 bg-white border rounded-xl flex items-center justify-center text-xs font-bold">Импорт CSV</div>
                </div>
              </div>
            </div>
            {/* floating badges */}
            <div className="hidden md:flex absolute -left-6 top-16 bg-white border shadow-xl rounded-2xl px-3 py-2 items-center gap-3">
              <div className="w-10 h-10 rounded-xl bg-emerald-500 flex items-center justify-center text-white"><TrendingUp size={18}/></div>
              <div><div className="text-xs text-slate-500">Экономия за месяц</div><div className="font-extrabold leading-none">+ 18 400 ₽</div></div>
            </div>
            <div className="hidden md:flex absolute -right-6 bottom-16 bg-white border shadow-xl rounded-2xl px-3 py-2 items-center gap-3">
              <div className="w-10 h-10 rounded-xl bg-violet-600 flex items-center justify-center text-white"><Shield size={18}/></div>
              <div><div className="text-xs text-slate-500">Финздоровье</div><div className="font-extrabold leading-none">8.7 / 10 • Отлично</div></div>
            </div>
          </div>
        </div>
      </section>

      {/* trust bar */}
      <section className="border-y bg-slate-50">
        <div className="max-w-[1200px] mx-auto px-4 py-4 flex flex-wrap gap-6 items-center justify-between text-xs font-semibold text-slate-600">
          <span className="flex items-center gap-2"><Building2 size={16}/> Совместимо с банками РФ</span>
          <span className="flex items-center gap-2"><Languages size={16}/> Мультивалютность • ₽ $ € ₿</span>
          <span className="flex items-center gap-2"><Smartphone size={16}/> PWA • iOS • Android • Desktop</span>
          <span className="flex items-center gap-2"><Globe size={16}/> Импорт из 20+ банков</span>
          <span className="hidden md:flex items-center gap-2"><GraduationCap size={16}/> Подходит для ИП и самозанятых</span>
        </div>
      </section>

      {/* 100+ features showcase */}
      <section id="features" className="max-w-[1200px] mx-auto px-4 py-12 md:py-16">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
          <div>
            <div className="inline-flex items-center gap-2 text-xs font-bold tracking-widest uppercase text-violet-600 bg-violet-50 px-3 py-1 rounded-full">100+ функций</div>
            <h2 className="mt-3 text-[28px] md:text-[36px] font-extrabold tracking-tight leading-none">Всё для денег — в одном приложении</h2>
            <p className="mt-3 text-slate-600 max-w-[640px]">Не просто учет трат. Полноценный финансовый центр: от чека в Пятерочке до ипотеки на 30 лет.</p>
          </div>
          <div className="flex items-center gap-2">
            <input value={filter} onChange={e=>setFilter(e.target.value)} placeholder="Поиск функции… напр. ипотека" className="w-[260px] px-4 py-2.5 rounded-xl border bg-slate-50 focus:bg-white outline-none focus:ring-2 focus:ring-violet-500"/>
            <Link to="/app" className="hidden md:inline-flex px-4 py-2.5 rounded-xl bg-slate-900 text-white font-semibold text-sm">Открыть приложение</Link>
          </div>
        </div>

        <div className="mt-8 grid md:grid-cols-3 lg:grid-cols-4 gap-4">
          {features.map(f=> (
            <div key={f.title} className="bg-white border rounded-2xl p-5 hover:shadow-lg hover:border-violet-200 transition">
              <div className="w-10 h-10 rounded-xl bg-violet-50 border border-violet-200 flex items-center justify-center text-violet-600"><f.icon size={18}/></div>
              <h3 className="mt-3 font-bold leading-tight">{f.title}</h3>
              <p className="mt-1 text-sm text-slate-600 leading-relaxed">{f.desc}</p>
            </div>
          ))}
        </div>

        <div className="mt-6 bg-slate-900 rounded-2xl p-5 md:p-6 text-white">
          <div className="flex flex-wrap items-center justify-between gap-4">
            <h3 className="font-bold flex items-center gap-2"><Sparkles size={18} className="text-violet-300"/> Полный список 105 функций</h3>
            <span className="text-xs bg-white/10 border border-white/20 px-3 py-1 rounded-full">{filtered.length} показано</span>
          </div>
          <div className="mt-4 flex flex-wrap gap-2">
            {filtered.map(f=> <span key={f} className="text-xs bg-white text-slate-900 px-2.5 py-1.5 rounded-full font-medium border">{f}</span>)}
          </div>
          <div className="mt-4 grid md:grid-cols-3 gap-3 text-xs">
            <div className="bg-white/5 border border-white/10 rounded-xl p-3"><b>Для семьи:</b> совместный бюджет, роли, лимиты детям, общие цели</div>
            <div className="bg-white/5 border border-white/10 rounded-xl p-3"><b>Для бизнеса:</b> ИП налоги, фриланс доходы, счета, экспорт для бухгалтера</div>
            <div className="bg-white/5 border border-white/10 rounded-xl p-3"><b>Для ипотеки:</b> досрочка, рефинансирование, налоговый вычет 650k</div>
          </div>
        </div>
      </section>

      {/* calculators teaser */}
      <section className="bg-slate-50 border-y">
        <div className="max-w-[1200px] mx-auto px-4 py-12 grid lg:grid-cols-2 gap-8">
          <div className="bg-white border rounded-2xl p-6">
            <h3 className="font-extrabold text-lg flex items-center gap-2"><Calculator className="text-violet-600"/> Калькулятор ипотеки — попробуйте прямо тут</h3>
            <p className="text-sm text-slate-600 mt-1">Аннуитет, переплата, график и выгода от досрочки. Точный расчет как в банке.</p>
            <div className="mt-4 grid grid-cols-3 gap-3 text-sm">
              <div className="bg-slate-50 border rounded-xl p-3"><div className="text-xs text-slate-500">Квартира</div><div className="font-black">6 500 000 ₽</div></div>
              <div className="bg-slate-50 border rounded-xl p-3"><div className="text-xs text-slate-500">Ставка</div><div className="font-black">7.9% годовых</div></div>
              <div className="bg-slate-50 border rounded-xl p-3"><div className="text-xs text-slate-500">Срок</div><div className="font-black">20 лет</div></div>
            </div>
            <div className="mt-4 bg-violet-600 text-white rounded-xl p-4 flex items-center justify-between">
              <div><div className="text-xs opacity-80">Платеж в месяц</div><div className="text-2xl font-black">54 120 ₽</div></div>
              <Link to="/app" className="px-4 py-2 bg-white text-violet-700 rounded-xl font-bold text-sm">Открыть в приложении</Link>
            </div>
            <div className="mt-3 text-xs text-slate-500">Переплата 6 488 800 ₽ • Вычет до 650 000 ₽ • Досрочка экономит до 1.2 млн</div>
          </div>
          <div className="space-y-4">
            <div className="bg-white border rounded-2xl p-6">
              <h4 className="font-bold">Почему Spendly?</h4>
              <ul className="mt-3 space-y-2 text-sm">
                {[
                  'Импорт из Сбер, Тинькофф, Альфа, ВТБ за 1 клик',
                  'Напоминает о платежах и подписках — не пропустишь',
                  'AI подсказывает где сэкономить до 23% бюджета',
                  'Работает без интернета, данные остаются у тебя',
                ].map(t=> <li key={t} className="flex gap-2"><span className="mt-1 w-5 h-5 rounded-full bg-emerald-100 text-emerald-600 flex items-center justify-center flex-shrink-0"><Check size={12}/></span>{t}</li>)}
              </ul>
            </div>
            <div className="bg-gradient-to-br from-slate-900 to-violet-900 rounded-2xl p-6 text-white">
              <div className="text-sm opacity-80">Отзыв</div>
              <p className="mt-2 font-medium leading-relaxed">«Закрыли ипотеку на 4 года раньше благодаря Spendly. Показывает сколько экономит каждый досрочный платеж. Магия!»</p>
              <div className="mt-3 flex items-center gap-3"><img src="https://i.pravatar.cc/100?img=15" className="w-8 h-8 rounded-full"/><div className="text-sm"><div className="font-bold">Мария, 34 • Москва</div><div className="text-xs opacity-70">Семья 3 человека • бюджет 210k</div></div></div>
            </div>
          </div>
        </div>
      </section>

      {/* pricing */}
      <section id="pricing" className="max-w-[1200px] mx-auto px-4 py-12">
        <div className="text-center max-w-[720px] mx-auto">
          <h2 className="text-[28px] md:text-[36px] font-extrabold tracking-tight">Честные тарифы</h2>
          <p className="mt-2 text-slate-600">Начни бесплатно. Прокачайся когда нужно больше.</p>
        </div>
        <div className="mt-8 grid md:grid-cols-3 gap-4">
          {[
            {name:'Старт', price:'0 ₽', sub:'навсегда', feats:['До 2 счетов','До 300 операций','Базовая аналитика','Экспорт CSV'], cta:'Начать', dark:false},
            {name:'Премиум', price:'299 ₽', sub:'/ мес', feats:['∞ счетов и операций','Ипотека и кредиты','AI рекомендации','Семейный доступ 5 чел','Приоритет поддержка'], cta:'Попробовать 14 дней', dark:true, badge:'Популярный'},
            {name:'Семья PRO', price:'599 ₽', sub:'/ мес', feats:['Всё из Премиум','10 участников','Детские кошельки','Бизнес отчеты','Персональный менеджер'], cta:'Выбрать', dark:false},
          ].map(p=>(
            <div key={p.name} className={`rounded-2xl border p-6 flex flex-col ${p.dark?'bg-slate-900 text-white border-slate-900 shadow-xl scale-[1.02]':'bg-white'}`}>
              {p.badge && <div className="self-start text-xs font-bold bg-violet-600 text-white px-3 py-1 rounded-full mb-3">{p.badge}</div>}
              <h3 className="font-extrabold text-lg">{p.name}</h3>
              <div className="mt-2 flex items-baseline gap-1"><span className="text-3xl font-black">{p.price}</span><span className={`text-sm ${p.dark?'text-white/60':'text-slate-500'}`}>{p.sub}</span></div>
              <ul className="mt-4 space-y-2 text-sm flex-1">
                {p.feats.map(f=> <li key={f} className="flex gap-2"><Check size={16} className={p.dark?'text-emerald-400':'text-emerald-600'}/>{f}</li>)}
              </ul>
              <button onClick={()=>onAuth('register')} className={`mt-6 w-full py-3 rounded-xl font-bold ${p.dark?'bg-white text-slate-900 hover:bg-slate-100':'bg-slate-900 text-white hover:bg-black'}`}>{p.cta}</button>
            </div>
          ))}
        </div>
        <div className="mt-6 text-center text-xs text-slate-500">Оплата картой, СБП, по счету для юр лиц. Отмена в 1 клик. Данные можно выгрузить всегда.</div>
      </section>

      {/* FAQ */}
      <section className="bg-slate-50 border-y">
        <div className="max-w-[900px] mx-auto px-4 py-12">
          <h2 className="text-2xl font-extrabold text-center">Частые вопросы</h2>
          <div className="mt-6 grid gap-3">
            {[
              {q:'Мои данные в безопасности?', a:'Да. Шифрование, PIN/biometry, оффлайн-хранилище. Мы не продаем данные. Можно включить сквозное шифрование.'},
              {q:'Как добавить ипотеку?', a:'В разделе Приложение → Кредиты. Укажи сумму, ставку, срок — получи график, переплату и сценарии досрочки.'},
              {q:'Можно вести семейный бюджет?', a:'Да. Пригласи до 10 участников, раздай роли, общий и личные кошельки, лимиты детям.'},
              {q:'Есть приложение на телефон?', a:'Да. Скачай на /download — PWA, iOS, Android, Windows, macOS, Linux. Синхронизация мгновенная.'},
            ].map(item=>(
              <details key={item.q} className="bg-white border rounded-2xl p-4 group">
                <summary className="font-semibold flex justify-between items-center cursor-pointer list-none">{item.q}<span className="w-7 h-7 rounded-full bg-slate-900 text-white flex items-center justify-center group-open:rotate-45 transition">+</span></summary>
                <p className="mt-2 text-sm text-slate-600 leading-relaxed">{item.a}</p>
              </details>
            ))}
          </div>
        </div>
      </section>

      {/* final CTA */}
      <section className="max-w-[1200px] mx-auto px-4 py-12">
        <div className="bg-gradient-to-br from-violet-600 via-indigo-600 to-slate-900 rounded-[32px] p-6 md:p-10 text-white relative overflow-hidden">
          <div className="absolute -right-20 -top-20 w-[400px] h-[400px] bg-white/10 rounded-full blur-3xl"/>
          <div className="relative grid lg:grid-cols-2 gap-8 items-center">
            <div>
              <h2 className="text-[28px] md:text-[40px] font-extrabold leading-none">Готов навести порядок в деньгах?</h2>
              <p className="mt-3 text-white/80">Присоединяйся к 63 000 человек, которые уже экономят до 23% бюджета со Spendly.</p>
              <div className="mt-6 flex flex-wrap gap-3">
                <button onClick={()=>onAuth('register')} className="px-6 py-3 bg-white text-slate-900 rounded-xl font-bold flex items-center gap-2">Создать аккаунт — бесплатно <ArrowRight size={18}/></button>
                <Link to="/download" className="px-6 py-3 bg-white/10 border border-white/20 rounded-xl font-bold backdrop-blur">Скачать приложение</Link>
              </div>
              <div className="mt-4 flex items-center gap-4 text-xs text-white/70">
                <span className="flex items-center gap-1"><Users size={14}/> 63k активных</span>
                <span className="flex items-center gap-1"><Shield size={14}/> 256-bit</span>
                <span className="flex items-center gap-1"><Zap size={14}/> Запуск 15 сек</span>
              </div>
            </div>
            <div className="bg-white rounded-2xl p-4 text-slate-900">
              <div className="flex items-center justify-between"><span className="font-bold">Быстрый старт</span><span className="text-xs bg-emerald-100 text-emerald-700 px-2 py-1 rounded-full font-bold">3 шага</span></div>
              <ol className="mt-4 space-y-3">
                {[
                  {n:1, t:'Зарегистрируйся', d:'Email и пароль — готово'},
                  {n:2, t:'Добавь счета и импорт', d:'Тинькофф/Сбер выписка или вручную'},
                  {n:3, t:'Получи план', d:'AI покажет где утекают деньги'},
                ].map(s=>(
                  <li key={s.n} className="flex gap-3">
                    <span className="w-8 h-8 rounded-xl bg-slate-900 text-white flex items-center justify-center font-black flex-shrink-0">{s.n}</span>
                    <div><div className="font-bold text-sm">{s.t}</div><div className="text-xs text-slate-600">{s.d}</div></div>
                  </li>
                ))}
              </ol>
              <Link to="/app" className="mt-4 w-full flex items-center justify-center gap-2 py-3 bg-violet-600 hover:bg-violet-700 text-white rounded-xl font-bold">Открыть демо-кабинет →</Link>
            </div>
          </div>
        </div>
      </section>

      <footer className="border-t bg-white">
        <div className="max-w-[1200px] mx-auto px-4 py-8 grid md:grid-cols-4 gap-8 text-sm">
          <div>
            <div className="flex items-center gap-2 font-extrabold text-base"><div className="w-8 h-8 rounded-xl bg-slate-900 text-white flex items-center justify-center">S</div>Spendly</div>
            <p className="mt-2 text-slate-600 leading-relaxed">Траты, кредиты, ипотека — под контролем. Сделано в России с заботой о каждом рубле.</p>
            <div className="mt-3 text-xs text-slate-500">© 2026 Spendly. Все права защищены.</div>
          </div>
          <div>
            <div className="font-bold">Продукт</div>
            <ul className="mt-3 space-y-2 text-slate-600"><li><Link to="/app" className="hover:text-slate-900">Приложение</Link></li><li><Link to="/download" className="hover:text-slate-900">Скачать</Link></li><li><a href="#features" className="hover:text-slate-900">Возможности</a></li><li><a href="#pricing" className="hover:text-slate-900">Тарифы</a></li></ul>
          </div>
          <div>
            <div className="font-bold">Сайты Spendly</div>
            <ul className="mt-3 space-y-2 text-slate-600">
              <li className="flex items-center gap-2"><span className="w-2 h-2 bg-violet-600 rounded-full"/> Ознакомительный — вы тут</li>
              <li><Link to="/app" className="hover:text-slate-900 flex items-center gap-2"><span className="w-2 h-2 bg-emerald-500 rounded-full"/> Счет — /app (кабинет)</Link></li>
              <li><Link to="/download" className="hover:text-slate-900 flex items-center gap-2"><span className="w-2 h-2 bg-sky-500 rounded-full"/> Скачивание — /download</Link></li>
            </ul>
          </div>
          <div>
            <div className="font-bold">Контакты</div>
            <ul className="mt-3 space-y-2 text-slate-600"><li>support@spendly.ru</li><li>Telegram: @spendly_bot</li><li>Москва, ул. Тверская 10</li></ul>
            <div className="mt-3 flex gap-2">
              <a className="w-8 h-8 rounded-xl bg-slate-900 text-white grid place-items-center" href="#">TG</a>
              <a className="w-8 h-8 rounded-xl bg-slate-900 text-white grid place-items-center" href="#">VK</a>
              <a className="w-8 h-8 rounded-xl bg-slate-900 text-white grid place-items-center" href="#">X</a>
            </div>
          </div>
        </div>
      </footer>
    </div>
  )
}
