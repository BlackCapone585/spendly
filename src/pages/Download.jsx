import { Link } from 'react-router-dom'
import { Download, Apple, Smartphone, Monitor, Globe, Shield, Zap, Check, Star, ArrowRight, Laptop, Terminal, QrCode, Puzzle } from 'lucide-react'

export default function DownloadPage({onAuth}){
  return (
    <div className="flex-1 bg-slate-50">
      <section className="bg-white border-b">
        <div className="max-w-[1200px] mx-auto px-4 py-10 md:py-14 grid lg:grid-cols-2 gap-8 items-center">
          <div>
            <div className="inline-flex items-center gap-2 text-xs font-bold tracking-widest uppercase bg-emerald-50 text-emerald-700 border border-emerald-200 px-3 py-1 rounded-full"><span className="w-2 h-2 bg-emerald-500 rounded-full animate-pulse"/> Доступно везде • Синхронизация 1 сек</div>
            <h1 className="mt-4 text-[32px] md:text-[48px] font-extrabold leading-none tracking-tight">Скачай <span className="bg-gradient-to-r from-violet-600 to-indigo-600 bg-clip-text text-transparent">Spendly</span> на все устройства</h1>
            <p className="mt-4 text-slate-600 leading-relaxed">Один аккаунт — везде. Веб, телефон, компьютер. Работает оффлайн, синхронизируется когда появится интернет. Твои деньги всегда под рукой.</p>
            <div className="mt-6 grid grid-cols-3 gap-3 text-center text-xs">
              <div className="bg-slate-50 border rounded-2xl p-3"><div className="font-black text-lg">4.9★</div><div className="text-slate-600">App Store</div></div>
              <div className="bg-slate-50 border rounded-2xl p-3"><div className="font-black text-lg">4.8★</div><div className="text-slate-600">Google Play</div></div>
              <div className="bg-slate-50 border rounded-2xl p-3"><div className="font-black text-lg">63k+</div><div className="text-slate-600">установок</div></div>
            </div>
            <div className="mt-6 flex flex-wrap gap-3">
              <a href="#platforms" className="px-6 py-3 bg-slate-900 text-white rounded-xl font-bold flex items-center gap-2">Выбрать платформу <ArrowRight size={16}/></a>
              <Link to="/app" className="px-6 py-3 bg-white border rounded-xl font-bold">Открыть веб-версию →</Link>
            </div>
            <div className="mt-4 flex items-center gap-2 text-xs text-slate-500"><Shield size={14}/> Подпись, проверка, без вирусов. Открытый аудит безопасности.</div>
          </div>
          <div className="bg-gradient-to-br from-violet-600 to-indigo-600 rounded-[28px] p-6 text-white relative overflow-hidden">
            <div className="absolute -right-10 -top-10 w-64 h-64 bg-white/10 rounded-full blur-2xl"/>
            <div className="relative">
              <div className="flex items-center gap-3">
                <div className="w-12 h-12 bg-white rounded-2xl flex items-center justify-center text-violet-600 font-black text-xl">S</div>
                <div><div className="font-extrabold leading-none">Spendly 3.0</div><div className="text-xs opacity-80">Сборка 3.0.14 • 14 августа 2026</div></div>
                <span className="ml-auto text-xs bg-white/20 border border-white/30 px-3 py-1 rounded-full">Что нового?</span>
              </div>
              <div className="mt-6 bg-white rounded-2xl p-4 text-slate-900">
                <div className="text-sm font-bold flex items-center gap-2"><Zap size={16} className="text-amber-500"/> Быстрая установка</div>
                <div className="mt-3 grid grid-cols-2 gap-2 text-sm">
                  <a className="flex items-center gap-2 p-3 border rounded-xl hover:bg-slate-50" href="#"><Apple size={18}/> App Store</a>
                  <a className="flex items-center gap-2 p-3 border rounded-xl hover:bg-slate-50" href="#"><Smartphone size={18}/> Google Play</a>
                  <a className="flex items-center gap-2 p-3 border rounded-xl hover:bg-slate-50" href="#"><Monitor size={18}/> Windows</a>
                  <a className="flex items-center gap-2 p-3 border rounded-xl hover:bg-slate-50" href="#"><Laptop size={18}/> macOS</a>
                </div>
                <div className="mt-3 text-xs text-slate-500 flex items-center gap-2"><QrCode size={14}/> Наведи камеру телефона на QR — скачается автоматически.</div>
                <div className="mt-3 grid place-items-center bg-slate-50 border rounded-xl p-3">
                  <div className="w-28 h-28 bg-white border rounded-xl grid place-items-center text-[10px] font-mono">[ QR CODE ]<br/>spendly.ru/dl</div>
                </div>
              </div>
              <div className="mt-4 flex gap-2 text-xs">
                <span className="px-3 py-1.5 bg-white text-slate-900 rounded-full font-bold">PWA — 1 клик</span>
                <span className="px-3 py-1.5 bg-white/10 border border-white/20 rounded-full">Размер ~18 МБ</span>
                <span className="px-3 py-1.5 bg-white/10 border border-white/20 rounded-full">Оффлайн ✓</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section id="platforms" className="max-w-[1200px] mx-auto px-4 py-8 grid md:grid-cols-3 gap-4">
        {[
          {icon: Globe, title:'Веб-приложение', desc:'Ничего не качай. Открой app.spendly.ru в браузере. PWA — установи как приложение.', btn:'Открыть /app', to:'/app', meta:'Рекомендуем • Мгновенный старт', color:'from-violet-600 to-indigo-600'},
          {icon: Apple, title:'iOS & macOS', desc:'iPhone, iPad, Mac. Face ID, виджеты, Siri: «запиши трату 500 кофе».', btn:'Скачать для iOS', meta:'App Store • 18 МБ • iOS 15+', color:'from-slate-900 to-slate-700'},
          {icon: Smartphone, title:'Android', desc:'Телефоны и планшеты. Биометрия, автозаполнение из SMS банков.', btn:'Скачать APK', meta:'Google Play • 22 МБ • Android 8+', color:'from-emerald-600 to-teal-600'},
        ].map(card=>(
          <div key={card.title} className="bg-white border rounded-2xl overflow-hidden flex flex-col">
            <div className={`h-2 bg-gradient-to-r ${card.color}`}/>
            <div className="p-5 flex-1">
              <div className="w-10 h-10 rounded-xl bg-slate-900 text-white grid place-items-center"><card.icon size={18}/></div>
              <h3 className="mt-3 font-extrabold">{card.title}</h3>
              <p className="mt-1 text-sm text-slate-600 leading-relaxed">{card.desc}</p>
              <div className="mt-3 text-xs bg-slate-50 border rounded-xl px-3 py-2 font-medium text-slate-700">{card.meta}</div>
            </div>
            <div className="p-3">
              {card.to ? <Link to={card.to} className="w-full flex items-center justify-center gap-2 py-3 rounded-xl bg-slate-900 text-white font-bold">{card.btn} →</Link> : <a href="#" className="w-full flex items-center justify-center gap-2 py-3 rounded-xl bg-slate-900 text-white font-bold">{card.btn} <Download size={16}/></a>}
            </div>
          </div>
        ))}
      </section>

      <section className="max-w-[1200px] mx-auto px-4 grid md:grid-cols-3 gap-4">
        {[
          {icon: Monitor, title:'Windows 10/11', desc:'Установщик .exe • Автообновление', btn:'Скачать .exe (64-bit)'},
          {icon: Laptop, title:'Linux', desc:'.deb / .rpm / AppImage', btn:'Скачать для Linux'},
          {icon: Puzzle, title:'Расширение', desc:'Chrome / Edge / Firefox', btn:'Установить'},
        ].map(c=>(
          <div key={c.title} className="bg-white border rounded-2xl p-5 flex items-center gap-4">
            <div className="w-10 h-10 rounded-xl bg-slate-50 border grid place-items-center"><c.icon size={18}/></div>
            <div className="flex-1"><div className="font-bold text-sm">{c.title}</div><div className="text-xs text-slate-600">{c.desc}</div></div>
            <a href="#" className="px-3 py-2 bg-white border rounded-xl text-xs font-bold hover:bg-slate-50 whitespace-nowrap">{c.btn}</a>
          </div>
        ))}
      </section>

      <section className="max-w-[1200px] mx-auto px-4 py-8 grid lg:grid-cols-2 gap-6">
        <div className="bg-white border rounded-2xl p-6">
          <h3 className="font-extrabold flex items-center gap-2"><Terminal size={18}/> Для гиков: PWA и Telegram</h3>
          <div className="mt-4 grid gap-3 text-sm">
            <div className="flex gap-3 p-3 bg-slate-50 border rounded-xl"><span className="w-8 h-8 rounded-lg bg-violet-600 text-white grid place-items-center font-bold">1</span><div><b>PWA за 1 клик:</b> открой /app → меню браузера → «Установить приложение». Работает оффлайн.</div></div>
            <div className="flex gap-3 p-3 bg-slate-50 border rounded-xl"><span className="w-8 h-8 rounded-lg bg-sky-600 text-white grid place-items-center font-bold">2</span><div><b>Telegram бот @spendly_bot:</b> пиши «кофе 350» — бот запишет трату, покажет баланс.</div></div>
            <div className="flex gap-3 p-3 bg-slate-50 border rounded-xl"><span className="w-8 h-8 rounded-lg bg-emerald-600 text-white grid place-items-center font-bold">3</span><div><b>Импорт:</b> выгрузи выписку из банка → перетащи CSV в приложение → авто-категоризация.</div></div>
          </div>
          <div className="mt-4 flex gap-2">
            <Link to="/app" className="px-4 py-2 bg-violet-600 text-white rounded-xl font-bold text-sm">Открыть PWA</Link>
            <a href="#" className="px-4 py-2 bg-white border rounded-xl font-bold text-sm">Открыть бота</a>
          </div>
        </div>
        <div className="bg-slate-900 text-white rounded-2xl p-6">
          <h3 className="font-extrabold">Системные требования</h3>
          <div className="mt-4 grid grid-cols-2 gap-3 text-sm">
            <div className="bg-white/5 border border-white/10 rounded-xl p-3"><div className="opacity-60 text-xs">Web</div><div className="font-bold mt-1">Любой современный браузер</div><div className="text-xs opacity-60 mt-1">Chrome 90+, Safari 15+</div></div>
            <div className="bg-white/5 border border-white/10 rounded-xl p-3"><div className="opacity-60 text-xs">Мобильные</div><div className="font-bold mt-1">iOS 15+, Android 8+</div><div className="text-xs opacity-60 mt-1">2 ГБ RAM</div></div>
            <div className="bg-white/5 border border-white/10 rounded-xl p-3"><div className="opacity-60 text-xs">Десктоп</div><div className="font-bold mt-1">Win 10+, macOS 12+, Linux</div><div className="text-xs opacity-60 mt-1">~150 МБ</div></div>
            <div className="bg-white/5 border border-white/10 rounded-xl p-3"><div className="opacity-60 text-xs">Безопасность</div><div className="font-bold mt-1">Шифрование, PIN, 2FA</div><div className="text-xs opacity-60 mt-1">Оффлайн-хранилище</div></div>
          </div>
          <div className="mt-4 p-3 bg-emerald-500/10 border border-emerald-500/20 rounded-xl text-sm flex gap-2"><Check size={16} className="text-emerald-400 mt-0.5"/> Обновления прилетают автоматически. Ничего не нужно переустанавливать.</div>
        </div>
      </section>

      <section className="max-w-[1200px] mx-auto px-4 pb-10">
        <div className="bg-white border rounded-2xl p-6">
          <h3 className="font-extrabold">Журнал версий</h3>
          <div className="mt-4 space-y-3 text-sm">
            {[
              {v:'3.0.14', d:'14 авг 2026', t:'AI-анализ трат, тепловая карта, досрочка ипотеки с графиком.'},
              {v:'3.0.0', d:'1 авг 2026', t:'Редизайн, PWA, семейный доступ, мультивалютность.'},
              {v:'2.5.1', d:'12 июл 2026', t:'Импорт из 20 банков, OCR чеков, подписки.'},
            ].map(r=>(
              <div key={r.v} className="flex gap-3 p-3 bg-slate-50 border rounded-xl">
                <span className="px-2.5 py-1 bg-slate-900 text-white rounded-full text-xs font-bold h-fit">{r.v}</span>
                <div><div className="font-bold">{r.t}</div><div className="text-xs text-slate-500">{r.d}</div></div>
              </div>
            ))}
          </div>
          <div className="mt-6 flex flex-wrap gap-3">
            <Link to="/" className="px-5 py-2.5 bg-slate-900 text-white rounded-xl font-bold text-sm">На ознакомительный сайт</Link>
            <Link to="/app" className="px-5 py-2.5 bg-white border rounded-xl font-bold text-sm">В приложение — считать деньги</Link>
            <button onClick={()=>onAuth('register')} className="px-5 py-2.5 bg-violet-600 text-white rounded-xl font-bold text-sm">Регистрация</button>
          </div>
          <div className="mt-4 flex items-center gap-2 text-xs text-slate-500"><Star size={14} className="text-amber-500"/> Доверяют 63k пользователей • Поддержка отвечает за 4 мин</div>
        </div>
      </section>
    </div>
  )
}
