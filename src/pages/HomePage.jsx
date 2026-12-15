import React, { useEffect, useRef, useState } from 'react';
import { ArrowUpRight, MapPin, Phone, MessageCircle } from 'lucide-react';
import { TLink } from '@/components/ui/Curtain';
import { usePinnedProgress } from '@/components/ui/motion';
import { SHOP, waLink } from '@/config/shop';
import { FiveWallsSection, CategoryShowcaseSection } from '@/components/home/ShowcaseSections';

const P = (n) => `/images/home/${n}.jpg`;
const IMG = { leaf: P('leaf-necklace'), six: P('bangles-ruby-six'), emerald: P('emerald-set'), blue: P('blue-necklace'), kundan: P('kundan'), halo: P('ruby-halo'), haram: P('haram-set'), pairRuby: P('bangles-pair-ruby'), pairGold: P('bangles-pair-gold'), rubyBand: P('ruby-band'), coinNeck: P('coin-necklace'), coinMala: P('coin-mala'), band: P('band-yellow'), roseA: P('rose-a'), roseB: P('rose-b'), initial: P('initial-s'), bracelet: P('bracelet'), signet: P('signet') };

const clamp = (n, a, b) => Math.min(b, Math.max(a, n));
const seg = (p, a, b) => clamp((p - a) / (b - a), 0, 1);
const ease = (t) => (t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2);
const win = (p, a, b, c, d) => Math.min(seg(p, a, b), 1 - seg(p, c, d));
const fx = (w, dy = 40) => ({ opacity: w, transform: `translateY(${(1 - w) * dy}px)`, filter: `blur(${(1 - w) * 8}px)` });
const GOLD = { backgroundImage: 'linear-gradient(180deg,#F6E2B3,#E2B86B 45%,#C59341)', WebkitBackgroundClip: 'text', backgroundClip: 'text', color: 'transparent' };
const pill = 'inline-flex items-center gap-2 rounded-full px-7 py-3.5 text-sm font-medium transition';
const pillGold = `${pill} bg-champagne text-night hover:bg-pearl`;
const pillGhost = `${pill} border border-pearl/30 text-pearl hover:bg-pearl/10`;
const ARCH = '999px 999px 28px 28px';

const CSS = `
@keyframes rise{from{transform:translateY(112%)}to{transform:none}}
@keyframes fadeUp{from{opacity:0;transform:translateY(18px)}to{opacity:1;transform:none}}
@keyframes mqL{to{transform:translateX(-50%)}}
@keyframes mqR{from{transform:translateX(-50%)}to{transform:none}}
@keyframes spin{to{transform:rotate(360deg)}}
@keyframes grow{from{transform:scaleX(0)}to{transform:scaleX(1)}}
@keyframes floatGlow{0%,100%{transform:translate3d(0,0,0) scale(1);opacity:.7}50%{transform:translate3d(24px,-18px,0) scale(1.08);opacity:1}}
@keyframes shimmer{0%{transform:translateX(-120%) skewX(-18deg);opacity:0}30%{opacity:.45}100%{transform:translateX(220%) skewX(-18deg);opacity:0}}
@media (prefers-reduced-motion:reduce){[data-home] *{animation:none!important;transition:none!important}}`;

function useSeen() {
  const ref = useRef(null);
  const [on, setOn] = useState(false);
  useEffect(() => {
    const el = ref.current;
    if (!el || !('IntersectionObserver' in window)) { setOn(true); return undefined; }
    const io = new IntersectionObserver(([e]) => { if (e.isIntersecting) { setOn(true); io.disconnect(); } }, { threshold: 0.3 });
    io.observe(el);
    return () => io.disconnect();
  }, []);
  return [ref, on];
}
// A line of text that rises out of a mask when it scrolls into view.
function Rise({ children, d = 0, className = '' }) {
  const [ref, on] = useSeen();
  return (
    <span ref={ref} className={`block overflow-hidden pb-[0.1em] ${className}`}>
      <span className="block" style={{ transform: on ? 'none' : 'translateY(112%)', transition: `transform 1.1s cubic-bezier(.2,.8,.2,1) ${d}ms` }}>{children}</span>
    </span>
  );
}

function Stage({ h, label, children }) {
  const [p, setP] = useState(0);
  const ref = usePinnedProgress(setP);
  return (
    <section ref={ref} data-in="true" aria-label={label} style={{ height: `${h}vh` }} className="relative bg-transparent">
      <div className="sticky top-0 h-screen overflow-hidden">{children(p)}</div>
    </section>
  );
}

// 1. Hero: an arched window that wipes between pieces on its own
const SLIDES = [
  { img: '/images/red-gold-1.jpg', kind: '22K Gold Bands', note: 'Sculpted rings on crimson velvet' },
  { img: '/images/red-gold-2.jpg', kind: 'Pavé & Rose Gold', note: 'Layered diamond-set bands' },
  { img: '/images/red-gold-3.jpg', kind: 'Solitaire & Pavé', note: 'Pear-cut & round brilliant rings' },
  { img: '/images/red-gold-4.jpg', kind: 'Floral Gold Ring', note: 'Hand-carved petal silhouette' },
  { img: '/images/red-gold-5.jpg', kind: 'Sculpted Earrings', note: 'Pavé-set gold links on velvet' },
];
function Hero() {
  const [s, setS] = useState({ i: 0, prev: -1 });
  const [m, setM] = useState({ x: 0, y: 0 });
  useEffect(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return undefined;
    const t = setInterval(() => setS((c) => ({ i: (c.i + 1) % SLIDES.length, prev: c.i })), 5200);
    return () => clearInterval(t);
  }, []);
  const H = 'min(70vh,640px)';
  return (
    <section data-in="true" aria-label="Welcome" className="relative min-h-screen overflow-hidden bg-transparent" onMouseMove={(e) => setM({ x: e.clientX / window.innerWidth - 0.5, y: e.clientY / window.innerHeight - 0.5 })}>
      <div className="pointer-events-none absolute inset-0" style={{ background: 'radial-gradient(ellipse 65% 75% at 25% 30%, rgba(138,24,36,0.55), transparent 70%), radial-gradient(ellipse 45% 60% at 72% 52%, rgba(226,184,107,0.22), transparent 70%)', animation: 'floatGlow 9s ease-in-out infinite' }} />
      <div className="relative mx-auto grid min-h-screen max-w-[1440px] items-end gap-8 px-5 pb-12 pt-24 sm:px-10 sm:pt-28 lg:grid-cols-[1.1fr_0.9fr] lg:items-center lg:gap-12">
        <div className="order-2 lg:order-1">
          <p className="mb-4 inline-flex items-center gap-2.5 text-[11px] uppercase tracking-[0.32em] text-champagne" style={{ animation: 'fadeUp .9s cubic-bezier(.2,.8,.2,1) .05s both' }}>
            <span className="h-px w-6 bg-champagne/70" />
            {SHOP.name}
          </p>
          <h1 className="font-display text-[clamp(54px,8.4vw,132px)] leading-[0.92] text-pearl">
            {['Crafted in', 'eternal gold.'].map((l, k) => (
              <span key={l} className="block overflow-hidden pb-[0.1em]"><span className="block" style={{ ...(k ? GOLD : null), animation: `rise 1.3s cubic-bezier(.2,.8,.2,1) ${0.2 + k * 0.15}s both` }}>{l}</span></span>
            ))}
          </h1>
          <p className="mt-6 max-w-md text-[15px] leading-relaxed text-pearl/75" style={{ animation: 'fadeUp 1s ease 0.9s both' }}>22K hallmarked gold, certified solitaires, and heirloom craftsmanship—curated for life’s defining moments.</p>
          <div className="mt-8 flex flex-wrap gap-3" style={{ animation: 'fadeUp 1s ease 1.1s both' }}>
            <TLink to="/collections" className={`${pill} bg-pearl text-night hover:bg-champagne`}>Explore collections <ArrowUpRight className="h-4 w-4" /></TLink>
            <TLink to="/chit" className={pillGhost}>The 10+1 gold chit</TLink>
          </div>
          <div className="mt-10 flex items-center gap-2" role="tablist" aria-label="Pieces">
            {SLIDES.map((sl, k) => (
              <button key={sl.kind} role="tab" aria-selected={k === s.i} aria-label={sl.kind} onClick={() => setS((c) => ({ i: k, prev: c.i }))} className="group py-3">
                <span className="relative block h-px w-10 bg-pearl/25 sm:w-14"><span key={k === s.i ? s.i : 'x'} className="absolute inset-0 origin-left bg-champagne" style={k === s.i ? { animation: 'grow 5.2s linear both' } : { transform: 'scaleX(0)' }} /></span>
              </button>
            ))}
          </div>
        </div>
        <div className="relative order-1 mx-auto h-[400px] w-full max-w-[330px] sm:h-[500px] sm:max-w-[400px] lg:order-2 lg:h-[min(70vh,640px)] lg:max-w-[480px]" style={{ transform: `perspective(1000px) rotateY(${m.x * 8}deg) rotateX(${m.y * -6}deg) translate3d(${m.x * -12}px, ${m.y * -8}px, 0)`, transition: 'transform .45s cubic-bezier(.2,.8,.2,1)', animation: 'fadeUp 1.2s ease .1s both' }}>
          <div className="group relative h-full w-full overflow-hidden rounded-[28px] bg-night transition-shadow duration-700" style={{ boxShadow: '0 30px 90px -20px rgba(145, 20, 34, 0.55), 0 0 0 1px rgba(216, 184, 138, 0.35)' }}>
            {SLIDES.map((sl, k) => {
              const on = k === s.i;
              return <img key={sl.img} src={sl.img} alt={on ? `${sl.kind}: ${sl.note}` : ''} className="absolute inset-0 h-full w-full object-cover" style={{ opacity: on ? 1 : 0, zIndex: on ? 2 : 1, transform: on ? 'scale(1.04)' : 'scale(1.14)', transition: 'opacity 1.1s cubic-bezier(.4,0,.2,1), transform 6s ease-out' }} />;
            })}
            <div key={`shim-${s.i}`} className="pointer-events-none absolute inset-y-0 left-0 z-10 w-1/2 bg-gradient-to-r from-transparent via-champagne/25 to-transparent" style={{ animation: 'shimmer 1.8s ease-out .2s both' }} />
            <div className="pointer-events-none absolute inset-x-0 bottom-0 z-10 flex items-end justify-between gap-4 bg-gradient-to-t from-night/95 via-night/50 to-transparent px-7 pb-7 pt-24 text-left">
              <div key={s.i} style={{ animation: 'fadeUp .9s ease .35s both' }}>
                <p className="font-display text-2xl text-champagne transition-transform duration-500 group-hover:translate-x-1">{SLIDES[s.i].kind}</p>
                <p className="mt-1 text-[13px] text-pearl/75">{SLIDES[s.i].note}</p>
              </div>
              <span className="shrink-0 rounded-full border border-champagne/35 bg-night/70 px-3 py-1 text-[11px] tabular-nums tracking-widest text-champagne backdrop-blur-sm">0{s.i + 1} / 0{SLIDES.length}</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

// 2. Two lines of type drifting in opposite directions, with jewels set between the words
const ROW1 = ['Temple gold', IMG.haram, 'Diamond solitaires', IMG.roseA, 'Emerald and ruby', IMG.emerald, 'Wedding bangles', IMG.pairGold];
const ROW2 = ['Rose gold', IMG.roseB, 'Coin necklaces', IMG.coinNeck, 'Kundan and pearl', IMG.kundan, 'Everyday gold', IMG.bracelet];
function Marquee() {
  const pillars = [
    ['BIS 916 Hallmarked', 'Pure 22K & 18K gold'],
    ['IGI Certified', 'Natural conflict-free diamonds'],
    ['10+1 Gold Chit', 'Zero-wastage monthly plan'],
  ];
  return (
    <section data-in="true" aria-label="Our standards" className="border-y border-champagne/20 bg-night/70 px-5 py-8 backdrop-blur-sm sm:px-10">
      <div className="mx-auto grid max-w-[1200px] gap-6 text-center sm:grid-cols-3">
        {pillars.map(([title, sub]) => (
          <div key={title}>
            <p className="font-display text-xl text-champagne sm:text-2xl">{title}</p>
            <p className="mt-1 text-xs tracking-wide text-pearl/65">{sub}</p>
          </div>
        ))}
      </div>
    </section>
  );
}

// 3. Colour stories: the room changes colour and a circle of the next piece opens over the last
const STORIES = [
  { name: 'Emerald', bg: '#0A2A20', img: IMG.emerald, note: 'Green fire between white stones, for the evening that asks for more.' },
  { name: 'Midnight', bg: '#0A1530', img: IMG.blue, note: 'Antique-cut diamonds on a gold frame, resting on blue velvet.' },
  { name: 'Ruby', bg: '#3A0C16', img: IMG.halo, note: 'Deep red set in pavé, the colour we are asked for most at weddings.' },
];
function Stories() {
  return (
    <Stage h={330} label="Colour stories">
      {(p) => {
        const i = Math.min(2, Math.floor(p * 3));
        return (
          <>
            <div
              className="absolute inset-0 transition-all duration-1000"
              style={{
                background: `linear-gradient(to bottom, transparent 0%, ${STORIES[i].bg} 12%, ${STORIES[i].bg} 88%, transparent 100%)`,
              }}
            />
            <div className="relative mx-auto grid h-full max-w-[1360px] items-center gap-6 px-5 pt-16 sm:px-10 lg:grid-cols-2">
              <div className="order-2 lg:order-1">
                {STORIES.map((c, k) => (
                  <div key={c.name} className="transition-all duration-700" style={{ opacity: k === i ? 1 : 0.28, transform: `translateX(${k === i ? 12 : 0}px)` }}>
                    <h2 className="font-display text-[clamp(52px,9vw,140px)] leading-[0.95] text-pearl">{c.name}</h2>
                    <p className="grid transition-all duration-700" style={{ gridTemplateRows: k === i ? '1fr' : '0fr' }}><span className="overflow-hidden text-[15px] leading-relaxed text-pearl/75 sm:max-w-md">{c.note}</span></p>
                  </div>
                ))}
              </div>
              <div className="relative order-1 mx-auto lg:order-2" style={{ width: 'min(64vw,440px)', height: 'min(52vh,580px)' }}>
                {STORIES.map((c, k) => {
                  const r = k === 0 ? 100 : ease(seg(p, k / 3 - 0.1, k / 3 + 0.06)) * 100;
                  return <img key={c.name} src={c.img} alt={k === i ? c.note : ''} className="absolute inset-0 h-full w-full object-cover" style={{ borderRadius: ARCH, clipPath: `circle(${r * 0.85}% at 50% 62%)`, transform: `scale(${1.12 - r * 0.0012})` }} />;
                })}
              </div>
            </div>
          </>
        );
      }}
    </Stage>
  );
}

// 4. Wedding wall: scrolling slides a long row of pieces sideways
const WALL = [[IMG.kundan, 46, 0], [IMG.six, 58, 9], [IMG.pairGold, 44, 2], [IMG.haram, 60, 12], [IMG.rubyBand, 42, 0], [IMG.pairRuby, 56, 8]];
function Wall() {
  return (
    <Stage h={400} label="Wedding wall">
      {(p) => (
        <>
          <h2 className="absolute left-5 top-[15vh] z-10 max-w-xl font-display text-[clamp(34px,5vw,72px)] leading-[1.02] text-pearl sm:left-10" style={{ opacity: 1 - seg(p, 0.5, 0.7) }}>Worn at the wedding, kept for every year after.</h2>
          <div className="absolute left-0 top-0 flex h-full w-max items-end gap-6 px-[6vw] pb-[14vh]" style={{ transform: `translateX(calc(${-p} * 100% + ${p} * 100vw))` }}>
            <div className="w-[34vw] shrink-0 sm:w-[30vw]" />
            {WALL.map(([src, h, lift], k) => (
              <div key={src} className="relative shrink-0 overflow-hidden bg-olive" style={{ height: `${h}vh`, aspectRatio: '3/4', borderRadius: k % 2 ? ARCH : 28, marginBottom: `${lift}vh` }}>
                <img src={src} alt="" className="h-full w-[130%] max-w-none object-cover" style={{ transform: `translateX(${(0.5 - p) * 18}%)` }} />
              </div>
            ))}
          </div>
          <div className="absolute inset-x-5 bottom-6 h-px bg-pearl/20 sm:inset-x-10"><div className="h-full origin-left bg-champagne" style={{ transform: `scaleX(${p})` }} /></div>
        </>
      )}
    </Stage>
  );
}

// 5. Two golds: two panels trade the width between them
function TwoGolds() {
  const sides = [[IMG.band, 'Yellow gold', '22K and 18K, BIS hallmarked'], [IMG.roseA, 'Rose gold', '18K, high polish']];
  return (
    <Stage h={260} label="Yellow gold and rose gold">
      {(p) => {
        const a = ease(seg(p, 0.05, 0.4)), b = ease(seg(p, 0.55, 0.9));
        const flex = [1 + 1.7 * (a - b), 1 + 1.7 * b];
        return (
          <div className="flex h-full flex-col justify-center px-4 pt-16 sm:px-8">
            <h2 className="mb-6 text-center font-display text-[clamp(36px,6vw,88px)] leading-none text-pearl" style={fx(win(p, 0, 0.1, 1, 1.1), 24)}>Two golds, one finger.</h2>
            <div className="flex gap-3" style={{ height: '62vh' }}>
              {sides.map(([src, t, n], k) => (
                <div key={t} className="relative min-w-0 overflow-hidden" style={{ flex: `${flex[k]} 1 0`, borderRadius: k ? '28px 220px 28px 28px' : '220px 28px 28px 28px' }}>
                  <img src={src} alt={`${t} ring`} className="absolute inset-0 h-full w-full object-cover" style={{ transform: `scale(${1.06 + 0.08 * (k ? b : a)})` }} />
                  <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-night/80 to-transparent p-5 pt-20"><p className="font-display text-2xl text-pearl sm:text-4xl">{t}</p><p className="text-[12px] text-pearl/75">{n}</p></div>
                </div>
              ))}
            </div>
          </div>
        );
      }}
    </Stage>
  );
}

// 6. Everyday: cards slide up and stack
const DAILY = [
  { img: IMG.initial, t: 'An initial, close to the collarbone', n: 'Fine chains with a diamond-set letter, light enough to forget you are wearing it.', bg: 'linear-gradient(135deg, #2A080D 0%, #120406 100%)' },
  { img: IMG.bracelet, t: 'A bangle for a working wrist', n: 'Slim, hinged and set with small stones that catch light without shouting.', bg: 'linear-gradient(135deg, #3A0A11 0%, #160507 100%)' },
  { img: '/images/red-gold-4.jpg', t: 'A floral ring, carved in gold', n: 'Hand-sculpted petals in 22K gold, resting lightly on the finger.', bg: 'linear-gradient(135deg, #24070B 0%, #0E0305 100%)' },
  { img: '/images/red-gold-5.jpg', t: 'Sculpted links, for every evening', n: 'Pavé-set gold drops crafted to catch warm light from every angle.', bg: 'linear-gradient(135deg, #420C14 0%, #190508 100%)' },
];
function Daily() {
  return (
    <Stage h={400} label="Everyday pieces">
      {(p) => {
        const e = DAILY.map((_, k) => (k === 0 ? 1 : ease(seg(p, 0.04 + (k - 1) * 0.27, 0.28 + (k - 1) * 0.27))));
        return (
          <>
            <h2 className="absolute inset-x-5 top-[12vh] text-center font-display text-[clamp(34px,5vw,68px)] leading-none text-pearl" style={{ opacity: 1 - seg(p, 0.7, 0.9) }}>Small pieces for ordinary days.</h2>
            <div className="absolute inset-x-4 top-[24vh] mx-auto h-[62vh] max-w-[1080px] sm:inset-x-8">
              {DAILY.map((c, k) => {
                const under = e.slice(k + 1).reduce((s, v) => s + v, 0);
                return (
                  <div key={c.t} className="absolute inset-0 grid overflow-hidden rounded-[32px] border border-champagne/25 shadow-[0_30px_80px_-30px_rgba(0,0,0,.9)] sm:grid-cols-2" style={{ background: c.bg, transform: `translateY(${(1 - e[k]) * 110 - under * 2.2}vh) scale(${1 - under * 0.04})`, opacity: 1 - under * 0.18 }}>
                    <img src={c.img} alt="" className="h-full min-h-0 w-full object-cover" style={{ gridRow: 'span 1' }} />
                    <div className="flex flex-col justify-center gap-3 p-6 sm:p-12">
                      <span className="text-[11px] uppercase tracking-[0.28em] text-champagne/80">0{k + 1} · Everyday</span>
                      <h3 className="font-display text-3xl leading-tight text-pearl sm:text-5xl">{c.t}</h3>
                      <p className="max-w-sm text-[14px] leading-relaxed text-pearl/70">{c.n}</p>
                    </div>
                  </div>
                );
              })}
            </div>
          </>
        );
      }}
    </Stage>
  );
}

// 7. Coins: a small circle opens into the full frame
function Coins() {
  const facts = [['22K', 'sealed coins'], ['1 g to 10 g', 'weights'], ['BIS', 'hallmarked']];
  return (
    <Stage h={260} label="Gold coins">
      {(p) => {
        const g = ease(seg(p, 0.05, 0.6));
        const d = `calc(26vh + 58vh * ${g})`;
        return (
          <div className="relative mx-auto grid h-full max-w-[1360px] items-center gap-4 px-5 pt-14 sm:px-10 lg:grid-cols-[1fr_auto]">
            <div className="order-2 lg:order-1" style={fx(win(p, 0, 0.2, 1, 1.1), 40)}>
              <h2 className="font-display text-[clamp(48px,8vw,124px)] leading-[0.93] text-pearl">Gold you can hold.</h2>
              <p className="mt-5 max-w-md text-[15px] leading-relaxed text-pearl/70">Coins sealed at the counter, strung into necklaces, or kept whole for the day they are needed.</p>
              <dl className="mt-8 flex flex-wrap gap-x-10 gap-y-4">
                {facts.map(([a, b]) => <div key={b} className="border-t border-pearl/20 pt-3"><dt className="font-display text-4xl text-champagne">{a}</dt><dd className="text-[12px] text-pearl/60">{b}</dd></div>)}
              </dl>
            </div>
            <div className="relative order-1 mx-auto lg:order-2" style={{ width: d, height: d }}>
              <div className="absolute -inset-4 rounded-full border border-dashed border-champagne/45" style={{ animation: 'spin 40s linear infinite' }} />
              <img src={IMG.coinNeck} alt="Gold coin necklace and earrings on a teal velvet bust" className="h-full w-full rounded-full object-cover" style={{ objectPosition: '50% 70%', transform: `rotate(${(1 - g) * -12}deg) scale(${1.1 - 0.1 * g})` }} />
              <div className="absolute -bottom-3 -left-4 h-[30%] w-[30%] overflow-hidden rounded-full ring-2 ring-night sm:-left-10" style={{ opacity: seg(p, 0.35, 0.6), transform: `translateY(${(1 - seg(p, 0.35, 0.6)) * 40}px)` }}><img src={IMG.coinMala} alt="Lakshmi coin necklace" className="h-full w-full object-cover" style={{ transform: 'scale(1.5)', transformOrigin: '50% 88%' }} /></div>
            </div>
          </div>
        );
      }}
    </Stage>
  );
}

// 8. Promises
const PROMISES = [['Hallmarked', 'Every piece carries a BIS hallmark, and a HUID on gold.'], ['Certified', 'Diamonds come with their grading report, so you know what you are paying for.'], ['Priced openly', 'Weight, rate and making charge are shown before you decide.']];
function Promises() {
  return (
    <section data-in="true" className="bg-transparent px-5 py-28 sm:px-10" aria-label="Our promises">
      <div className="mx-auto grid max-w-[1360px] gap-12 md:grid-cols-3">
        {PROMISES.map(([t, n], k) => <PromiseItem key={t} t={t} n={n} d={k * 140} />)}
      </div>
    </section>
  );
}
function PromiseItem({ t, n, d }) {
  const [ref, on] = useSeen();
  return (
    <div ref={ref}>
      <div className="h-px origin-left bg-champagne" style={{ transform: on ? 'scaleX(1)' : 'scaleX(0)', transition: `transform 1.2s cubic-bezier(.2,.8,.2,1) ${d}ms` }} />
      <Rise d={d + 200} className="mt-6"><h3 className="font-display text-5xl text-pearl">{t}</h3></Rise>
      <p className="mt-3 max-w-xs text-[14px] leading-relaxed text-pearl/65" style={{ opacity: on ? 1 : 0, transition: `opacity 1s ease ${d + 500}ms` }}>{n}</p>
    </div>
  );
}

// 9. The chit: two doors slide apart onto the offer
function Vault() {
  const door = (side) => 'absolute inset-y-0 w-1/2 bg-night ' + (side === 'l' ? 'left-0 border-r' : 'right-0 border-l') + ' border-champagne/30';
  const word = 'absolute bottom-[10vh] font-display text-[clamp(88px,17vw,280px)] leading-[0.8] text-pearl';
  return (
    <Stage h={340} label="The gold chit">
      {(p) => {
        const open = ease(seg(p, 0.32, 0.64));
        const card = win(p, 0.5, 0.7, 1.1, 1.2);
        return (
          <>
            <img src={IMG.pairGold} alt="" className="absolute inset-0 h-full w-full object-cover" style={{ transform: `scale(${1.2 - 0.2 * open})` }} />
            <div className="absolute inset-0 bg-night/70" />
            <div className="absolute inset-0 grid place-items-center px-5" style={fx(card, 30)}>
              <div className="max-w-2xl rounded-[36px] border border-champagne/25 bg-olive/90 p-8 text-center backdrop-blur sm:p-12">
                <h2 className="text-4xl leading-[1.05] text-pearl sm:text-6xl">Pay for ten months. We add the eleventh.</h2>
                <p className="mx-auto mt-4 max-w-md text-[15px] leading-relaxed text-pearl/70">Save a fixed amount each month and redeem it as jewellery or coins at the showroom.</p>
                <div className="mt-7 flex flex-wrap justify-center gap-3">
                  <TLink to="/chit" className={pillGold}>Work out my chit</TLink>
                  <a href={waLink('Hello, I would like to join the 10+1 gold chit.')} target="_blank" rel="noreferrer" className={pillGhost}>Ask on WhatsApp</a>
                </div>
              </div>
            </div>
            <div className={door('l')} style={{ transform: `translateX(${-open * 101}%)`, background: 'radial-gradient(ellipse 90% 70% at 100% 50%, #2A2216, #0B0907 70%)' }}><p className={`${word} left-[5vw]`}>THE</p></div>
            <div className={door('r')} style={{ transform: `translateX(${open * 101}%)`, background: 'radial-gradient(ellipse 90% 70% at 0% 50%, #2A2216, #0B0907 70%)' }}><p className={`${word} right-[5vw]`} style={GOLD}>CHIT</p></div>
            <div className="absolute left-1/2 top-[16vh] z-10 h-[44vh] w-[min(30vw,260px)] min-w-[150px] overflow-hidden rounded-t-full rounded-b-[24px] ring-1 ring-champagne/40" style={{ opacity: 1 - seg(p, 0.22, 0.4), transform: `translateX(-50%) scale(${1 + seg(p, 0, 0.35) * 0.12})` }}><img src={IMG.rubyBand} alt="Ruby and diamond gold band" className="h-full w-full object-cover" /></div>
          </>
        );
      }}
    </Stage>
  );
}

// 10. Visit
function Visit() {
  return (
    <Stage h={240} label="Visit the showroom">
      {(p) => {
        const o = ease(seg(p, 0.05, 0.6));
        return (
          <div className="relative mx-auto grid h-full max-w-[1360px] items-center gap-6 px-5 pt-16 sm:px-10 lg:grid-cols-[1.2fr_0.8fr]">
            <div className="order-2 lg:order-1">
              <h2 className="font-display text-[clamp(46px,7.6vw,120px)] leading-[0.95] text-pearl" style={fx(seg(p, 0, 0.3), 50)}>Come and sit down with the jewellery.</h2>
              <div className="mt-8 max-w-md rounded-[28px] bg-olive/95 p-6" style={fx(seg(p, 0.3, 0.6), 40)}>
                <p className="text-[14px] leading-relaxed text-pearl/75">Open {SHOP.hours[0][1]}, Monday to Saturday. Tell us what you are looking for and we will have it on the counter.</p>
                <div className="mt-5 flex flex-wrap gap-3">
                  <TLink to="/visit" className={`${pillGold} py-3`}><MapPin className="h-4 w-4" />Plan your visit</TLink>
                  <a href={SHOP.phoneHref} className={`${pillGhost} py-3`}><Phone className="h-4 w-4" />Call</a>
                  <a href={waLink('Hello, I would like to know more.')} target="_blank" rel="noreferrer" className={`${pillGhost} py-3`}><MessageCircle className="h-4 w-4" />WhatsApp</a>
                </div>
              </div>
            </div>
            <div className="order-1 mx-auto overflow-hidden bg-olive lg:order-2" style={{ width: 'min(70vw,420px)', height: 'min(56vh,560px)', borderRadius: ARCH, clipPath: `inset(${(1 - o) * 100}% 0 0 0)` }}>
              <img src={IMG.six} alt="Six gold bangles set with rubies" className="h-full w-full object-cover" style={{ transform: `scale(${1.3 - 0.3 * o})` }} />
            </div>
          </div>
        );
      }}
    </Stage>
  );
}

export default function HomePage() {
  return (
    <div
      data-home
      data-in="true"
      className="text-pearl"
      style={{
        backgroundColor: '#0B0304',
        backgroundImage:
          'radial-gradient(ellipse 80% 55% at 15% 10%, rgba(145, 20, 34, 0.55), transparent 65%), radial-gradient(ellipse 65% 50% at 85% 85%, rgba(110, 14, 24, 0.45), transparent 65%)',
      }}
    >
      <style>{CSS}</style>
      <Hero />
      <FiveWallsSection />
      <CategoryShowcaseSection />
      <Stories />
      <Wall />
      <TwoGolds />
      <Daily />
      <Coins />
      <Promises />
      <Vault />
      <Visit />
    </div>
  );
}
