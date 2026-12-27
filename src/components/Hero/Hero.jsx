import React, { useEffect, useRef, useState } from 'react';
import { openEstimatorModal, openScheduleModal } from '../../lib/leadAutomation';

function StartProjectButton({ className = '' }) {
  return (
    <button
      type="button"
      onClick={() => openEstimatorModal()}
      className={`group inline-flex items-center justify-center gap-2 h-12 px-6 rounded-full bg-coral text-white text-[15px] font-medium tracking-[-0.01em] transition-[transform,background-color,box-shadow] duration-200 hover:-translate-y-px hover:bg-coral-hover hover:shadow-coral-glow active:translate-y-0 active:scale-[0.98] select-none cursor-pointer whitespace-nowrap ${className}`}
    >
      <span>Start a project</span>
      <svg className="w-4 h-4 transition-transform duration-200 group-hover:translate-x-0.5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
        <path d="M5 12h14M13 6l6 6-6 6" />
      </svg>
    </button>
  );
}

function BookCallButton({ className = '' }) {
  return (
    <button
      type="button"
      onClick={() => openScheduleModal('Web Applications')}
      className={`inline-flex items-center justify-center gap-2 h-12 px-6 rounded-full border border-white/15 bg-black/20 backdrop-blur-md text-white text-[15px] font-medium tracking-[-0.01em] transition-[transform,background-color,border-color] duration-200 hover:-translate-y-px hover:bg-white/[0.09] hover:border-white/30 active:translate-y-0 active:scale-[0.98] select-none cursor-pointer whitespace-nowrap ${className}`}
    >
      Book a call
    </button>
  );
}


/** Scales a fixed-size mock to its frame, so the UI stays crisp and in proportion at any width. */
function useFitScale(baseWidth) {
  const ref = useRef(null);
  const [scale, setScale] = useState(1);
  useEffect(() => {
    const el = ref.current;
    if (!el) return undefined;
    const ro = new ResizeObserver(([entry]) => setScale(entry.contentRect.width / baseWidth));
    ro.observe(el);
    return () => ro.disconnect();
  }, [baseWidth]);
  return [ref, scale];
}

function Scaled({ width, height, children, className = '' }) {
  const [ref, scale] = useFitScale(width);
  return (
    <div ref={ref} className={`relative w-full overflow-hidden ${className}`} style={{ height: height * scale }}>
      <div className="absolute top-0 left-0 origin-top-left" style={{ width, height, transform: `scale(${scale})` }}>
        {children}
      </div>
    </div>
  );
}

const BARS = [38, 52, 46, 84, 58, 66, 60];
const DAYS = ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'];

/** A business dashboard of the kind we build (CRM / ERP), drawn in code at 640 x 360. */
function DashboardMock() {
  return (
    <div className="w-[640px] h-[360px] flex bg-[#0F0F11] text-white font-display">
      <aside className="w-[132px] border-r border-white/[0.07] px-3 py-4 flex flex-col gap-1">
        <div className="flex items-center gap-2 px-2 mb-4">
          <span className="w-5 h-5 rounded-md bg-coral" />
          <span className="text-[12px] font-semibold tracking-tight">Northwind</span>
        </div>
        {['Dashboard', 'Orders', 'Customers', 'Inventory', 'Invoices', 'Reports'].map((item, i) => (
          <span
            key={item}
            className={`px-2 py-1.5 rounded-md text-[11px] ${i === 0 ? 'bg-white/[0.08] text-white' : 'text-white/45'}`}
          >
            {item}
          </span>
        ))}
      </aside>
      <div className="flex-1 p-4 flex flex-col gap-3">
        <div className="flex items-center justify-between">
          <span className="text-[14px] font-semibold tracking-tight">Dashboard</span>
          <span className="text-[10px] text-white/50 border border-white/10 rounded-md px-2 py-1">This week</span>
        </div>
        <div className="grid grid-cols-3 gap-2.5">
          {[
            ['Revenue', '₹4.82L', '+12%'],
            ['Orders', '186', '+8%'],
            ['New leads', '42', '+21%'],
          ].map(([label, value, delta]) => (
            <div key={label} className="rounded-lg border border-white/[0.07] bg-white/[0.03] p-2.5">
              <div className="text-[10px] text-white/45">{label}</div>
              <div className="mt-1 flex items-baseline gap-1.5">
                <span className="text-[17px] font-semibold tracking-tight">{value}</span>
                <span className="text-[9.5px] text-emerald-400">{delta}</span>
              </div>
            </div>
          ))}
        </div>
        <div className="flex-1 grid grid-cols-5 gap-2.5 min-h-0">
          <div className="col-span-3 rounded-lg border border-white/[0.07] bg-white/[0.03] p-3 flex flex-col">
            <span className="text-[10px] text-white/45">Sales by day</span>
            <div className="flex-1 flex items-end gap-2 pt-2">
              {BARS.map((h, i) => (
                <div key={DAYS[i]} className="flex-1 flex flex-col items-center gap-1 h-full justify-end">
                  <div className={`w-full rounded-[3px] ${i === 3 ? 'bg-coral' : 'bg-white/15'}`} style={{ height: `${h}%` }} />
                  <span className="text-[8.5px] text-white/35">{DAYS[i]}</span>
                </div>
              ))}
            </div>
          </div>
          <div className="col-span-2 rounded-lg border border-white/[0.07] bg-white/[0.03] p-3 flex flex-col gap-2">
            <span className="text-[10px] text-white/45">Recent orders</span>
            {[
              ['#1042', 'Paid', 'text-emerald-400 bg-emerald-400/10'],
              ['#1041', 'Shipped', 'text-sky-300 bg-sky-300/10'],
              ['#1040', 'Packing', 'text-amber-300 bg-amber-300/10'],
              ['#1039', 'Paid', 'text-emerald-400 bg-emerald-400/10'],
            ].map(([id, status, cls]) => (
              <div key={id} className="flex items-center justify-between text-[10.5px]">
                <span className="text-white/75">{id}</span>
                <span className={`px-1.5 py-0.5 rounded text-[9px] ${cls}`}>{status}</span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}

/** A booking app screen of the kind we build, drawn in code at 220 x 460. */
function BookingAppMock() {
  return (
    <div className="w-[220px] h-[460px] bg-[#0F0F11] text-white font-display flex flex-col px-3.5 pt-3 pb-3">
      <div className="flex justify-between text-[9px] text-white/60 mb-4">
        <span>9:41</span>
        <span>●●● ▮</span>
      </div>
      <span className="text-[10px] text-white/45">Glow Clinic</span>
      <span className="text-[17px] font-semibold tracking-tight mb-3">Book a visit</span>
      <div className="flex gap-1.5 mb-4">
        {[['Mon', '29'], ['Tue', '30'], ['Wed', '31'], ['Thu', '01']].map(([d, n], i) => (
          <div
            key={n}
            className={`flex-1 rounded-lg py-1.5 flex flex-col items-center ${i === 1 ? 'bg-coral text-white' : 'bg-white/[0.06] text-white/70'}`}
          >
            <span className="text-[8.5px] opacity-80">{d}</span>
            <span className="text-[13px] font-semibold">{n}</span>
          </div>
        ))}
      </div>
      <span className="text-[10px] text-white/45 mb-2">Available times</span>
      <div className="grid grid-cols-3 gap-1.5 mb-4">
        {['10:00', '11:00', '12:30', '15:00', '16:30', '18:00'].map((t, i) => (
          <span
            key={t}
            className={`text-center rounded-md py-1.5 text-[10.5px] border ${i === 1 ? 'border-coral text-white bg-coral/15' : 'border-white/10 text-white/65'}`}
          >
            {t}
          </span>
        ))}
      </div>
      <div className="rounded-lg bg-white/[0.05] border border-white/[0.07] p-2.5 mb-auto">
        <div className="text-[11px] font-medium">Skin consultation</div>
        <div className="text-[9.5px] text-white/50 mt-0.5">Tue 30, 11:00 · 30 min</div>
      </div>
      <span className="mt-3 rounded-full bg-coral text-center text-[11.5px] font-medium py-2.5">Confirm booking</span>
      <div className="mt-3 flex justify-around text-[8.5px] text-white/40">
        <span className="text-white">Home</span>
        <span>Bookings</span>
        <span>Profile</span>
      </div>
    </div>
  );
}

/**
 * What we build, shown as working UI rather than a mood: a business dashboard in a browser,
 * a booking app on a phone and an AI agent booking a call. Each promise in the headline
 * (websites, apps, AI agents) has its picture. All of it is drawn in code, so it stays sharp.
 */
function AgentCard() {
  return (
    <div
      aria-label="Example of an AI agent we build"
      className="w-full rounded-2xl border border-white/12 bg-[#121214]/90 backdrop-blur-xl p-3.5 shadow-[0_24px_60px_-18px_rgba(0,0,0,0.95)] font-display"
    >
      <div className="flex items-center justify-between mb-3">
        <span className="flex items-center gap-2 text-[12px] text-white/80 font-medium">
          <span className="w-5 h-5 rounded-md bg-coral/15 text-coral grid place-items-center text-[10px] font-semibold">AI</span>
          Lead agent
        </span>
        <span className="flex items-center gap-1.5 text-[10px] text-emerald-400/90">
          <span className="relative flex w-1.5 h-1.5">
            <span className="absolute inset-0 rounded-full bg-emerald-400 animate-ping opacity-60" />
            <span className="relative w-1.5 h-1.5 rounded-full bg-emerald-400" />
          </span>
          Live
        </span>
      </div>
      <div className="flex flex-col gap-2 text-[11.5px] leading-snug">
        <p className="self-end max-w-[85%] rounded-xl rounded-br-sm bg-white/[0.08] text-white/85 px-2.5 py-1.5">
          Can you build online booking for our clinic?
        </p>
        <p className="self-start max-w-[90%] rounded-xl rounded-bl-sm bg-coral/15 text-white/90 px-2.5 py-1.5">
          Yes. I have noted two branches and online payments. Shall I book a call?
        </p>
        <div className="mt-1 flex items-center gap-2 rounded-lg border border-white/10 bg-white/[0.03] px-2.5 py-2 text-[11px] text-white/75">
          <svg className="w-3.5 h-3.5 text-emerald-400 flex-shrink-0" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M20 6 9 17l-5-5" /></svg>
          Call booked, Tue 11:00
        </div>
      </div>
    </div>
  );
}

function BrowserFrame() {
  return (
    <div className="text-left rounded-2xl overflow-hidden border border-white/12 bg-[#141416] shadow-[0_40px_120px_-30px_rgba(0,0,0,0.95)]">
      <div className="flex items-center gap-1.5 px-4 h-8 sm:h-10 border-b border-white/10 bg-[#18181B]">
        <span className="w-2.5 h-2.5 rounded-full bg-white/15" />
        <span className="w-2.5 h-2.5 rounded-full bg-white/15" />
        <span className="w-2.5 h-2.5 rounded-full bg-white/15" />
        <span className="ml-3 flex-1 max-w-[280px] h-5 rounded-md bg-white/[0.06] text-[11px] leading-5 px-2 text-white/45 font-display truncate">
          app.northwind / dashboard
        </span>
      </div>
      <Scaled width={640} height={360}>
        <DashboardMock />
      </Scaled>
    </div>
  );
}

function PhoneFrame() {
  return (
    <div className="rounded-[22px] xl:rounded-[28px] p-[4px] xl:p-[5px] bg-[#1C1C1F] border border-white/15 shadow-[0_30px_80px_-20px_rgba(0,0,0,0.95)]">
      <div className="overflow-hidden rounded-[18px] xl:rounded-[23px]">
        <Scaled width={220} height={460}>
          <BookingAppMock />
        </Scaled>
      </div>
    </div>
  );
}

/**
 * The work as the hero's backdrop: a business dashboard rising from the bottom edge, a booking
 * app on the left and an AI agent on the right, all drawn in code so they stay sharp. A dark wash
 * behind the centred copy keeps the headline readable.
 */
function HeroBackdrop({ R }) {
  return (
    <div aria-hidden="true" className="absolute inset-0 pointer-events-none select-none">
      <div {...R(5, 'hidden xl:block absolute left-[4%] 2xl:left-[7%] top-[34%] w-[168px]')}>
        <div className="opacity-60 text-left"><PhoneFrame /></div>
      </div>
      <div {...R(5, 'hidden xl:block absolute right-[4%] 2xl:right-[7%] top-[26%] w-[250px]')}>
        <div className="opacity-60"><div className="text-left"><AgentCard /></div></div>
      </div>
      {/* Dark wash behind the copy */}
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_55%_50%_at_50%_38%,rgba(10,10,10,0.88),rgba(10,10,10,0.45)_65%,transparent_100%)]" />
      <div className="absolute inset-x-0 bottom-0 h-24 bg-gradient-to-t from-[#0A0A0A] to-transparent" />
    </div>
  );
}

export default function Hero({ isVisible = true }) {
  // Sequential entrance: element `step` rises in step * 110 ms after the intro hands over
  const R = (step, classes = '') => ({
    className: `${classes} ${isVisible ? 'hero-rise' : 'hero-wait'}`,
    style: { '--rise-delay': `${step * 110}ms` },
  });

  return (
    <section
      id="home"
      aria-label="C2B Studio"
      className={`relative w-full flex-shrink-0 h-[calc(100svh-3.5rem)] sm:h-[calc(100vh-4rem)] min-h-[600px] overflow-hidden transition-opacity duration-500 ease-out ${
        isVisible ? 'opacity-100 pointer-events-auto' : 'opacity-0 pointer-events-none'
      }`}
    >
      <HeroBackdrop R={R} />

      {/* Copy and actions, centred */}
      <div className="relative z-10 h-full w-full max-w-5xl mx-auto px-5 sm:px-10 flex flex-col items-center text-center pt-[8svh] sm:pt-[10vh] pointer-events-none">
        <p {...R(0, 'font-mono text-[11px] sm:text-xs uppercase tracking-[0.22em] text-coral')}>
          You think it. We make it real.
        </p>
        <h1 {...R(1, 'mt-5 sm:mt-6 font-display font-semibold text-white text-[33px] leading-[1.06] xs:text-[40px] sm:text-[58px] lg:text-[68px] xl:text-[76px] tracking-[-0.045em] lg:leading-[1.0] text-balance')}>
          Custom software <span className="text-white/50">that runs your business.</span>
        </h1>
        <p {...R(2, 'mt-5 sm:mt-7 font-display text-[15px] sm:text-lg text-white/70 leading-relaxed tracking-[-0.01em] max-w-[40rem] text-balance')}>
          Billing systems, CRM and ERP, websites, mobile apps, SaaS and AI agents. We design and build it
          from the first call to launch, then stay on for support. You own every line of code.
        </p>
        <div {...R(3, 'mt-7 sm:mt-9 flex flex-col items-center gap-3.5 pointer-events-auto w-full')}>
          <div className="grid grid-cols-2 sm:flex gap-2.5 sm:gap-3 w-full sm:w-auto">
            <StartProjectButton className="w-full sm:w-auto" />
            <BookCallButton className="w-full sm:w-auto" />
          </div>
          <p className="font-display text-[13px] text-white/50 tracking-[-0.005em]">
            Free 15-minute discovery call, no commitment.
          </p>
        </div>

        {/* The dashboard rises from the bottom edge, under the actions */}
        <div aria-hidden="true" {...R(4, 'mt-12 sm:mt-14 flex-shrink-0 w-[118%] xs:w-[112%] sm:w-[92%] lg:w-[78%] xl:w-[62%] max-w-[860px]')}>
          <div className="opacity-80 [mask-image:linear-gradient(to_bottom,black_40%,transparent_90%)]">
            <BrowserFrame />
          </div>
        </div>
      </div>
    </section>
  );
}
