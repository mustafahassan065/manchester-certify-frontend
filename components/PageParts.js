'use client';

import { useEffect, useRef, useState } from 'react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { ArrowRight, CheckCircle2, Plus } from 'lucide-react';

/* =====================================================================
   Shared building blocks for Manchester Certify pages.
   Design tokens (navy / navy-dark / gold / gold-dark / gold-light) are
   unchanged, these components only wrap the markup already used on the
   existing pages so content can be edited as plain data.
   ===================================================================== */

/* ---------- Animated counter ---------- */
export function Counter({ value, suffix = '', className = 'text-3xl sm:text-4xl font-extrabold text-navy tabular-nums' }) {
  const decimals = Number.isInteger(value) ? 0 : 1;
  const [count, setCount] = useState(0);
  const ref = useRef(null);
  const started = useRef(false);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting && !started.current) {
            started.current = true;
            const duration = 1500;
            const start = performance.now();
            const step = (now) => {
              const progress = Math.min((now - start) / duration, 1);
              const eased = 1 - Math.pow(1 - progress, 3);
              setCount(Number((eased * value).toFixed(decimals)));
              if (progress < 1) requestAnimationFrame(step);
              else setCount(value);
            };
            requestAnimationFrame(step);
          }
        });
      },
      { threshold: 0.4 }
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, [value, decimals]);

  return (
    <span ref={ref} className={className}>
      {count.toFixed(decimals)}{suffix}
    </span>
  );
}

/* ---------- Section heading ---------- */
export function SectionHead({ eyebrow, title, intro, dark = false, left = false }) {
  return (
    <div className={`${left ? '' : 'text-center mx-auto'} max-w-2xl mb-14`}>
      {eyebrow && (
        <p className={`${dark ? 'text-gold' : 'text-gold-dark'} text-sm font-bold tracking-[0.25em] mb-3`}>{eyebrow}</p>
      )}
      <h2 className={`font-sans text-3xl sm:text-4xl font-extrabold leading-tight ${dark ? 'text-white' : 'text-navy'}`}>{title}</h2>
      {intro && (
        <p className={`${dark ? 'text-white/60' : 'text-navy/60'} leading-relaxed mt-5`}>{intro}</p>
      )}
    </div>
  );
}

/* ---------- Hero ---------- */
export function PageHero({
  eyebrow, title, highlight, intro, image, imageAlt = 'Manchester skyline',
  primary, secondary, Icon, features = [], pills = [], center = false,
}) {
  const [mounted, setMounted] = useState(false);
  useEffect(() => setMounted(true), []);
  const on = (hidden, shown) => (mounted ? shown : hidden);

  return (
    <section className="relative bg-navy pt-32 sm:pt-36 pb-0 overflow-hidden min-h-[92vh] flex flex-col">
      <div className="absolute inset-0 z-0">
        <img src={image} alt={imageAlt} className="w-full h-full object-cover" />
        <div className="absolute inset-0 bg-navy/65" />
        <div className="absolute inset-0 bg-gradient-to-t from-navy via-navy/10 to-transparent" />
      </div>

      <div className="relative z-10 flex-1 flex items-center max-w-content mx-auto px-6 w-full pt-6">
        <div className={center ? 'w-full text-center' : 'grid lg:grid-cols-[1.15fr_0.85fr] gap-10 lg:gap-14 items-center w-full'}>
          <div>
            <p className={`text-gold text-xs sm:text-sm font-bold tracking-[0.3em] mb-5 transition-all duration-700 ${on('opacity-0 translate-y-4', 'opacity-100 translate-y-0')}`}>
              {eyebrow}
            </p>
            <h1 className={`font-sans text-3xl sm:text-5xl lg:text-[3.6rem] font-extrabold text-white mb-6 leading-[1.15] sm:leading-tight transition-all duration-700 delay-100 ${on('opacity-0 translate-y-6', 'opacity-100 translate-y-0')}`}>
              {title}
              <br />
              <span className="text-gold">{highlight}</span>
            </h1>
            <p className={`text-white/85 text-base sm:text-lg ${center ? 'max-w-3xl mx-auto' : 'max-w-xl'} mb-9 leading-relaxed transition-all duration-700 delay-200 ${on('opacity-0 translate-y-6', 'opacity-100 translate-y-0')}`}>
              {intro}
            </p>
            <div className={`flex flex-wrap gap-3 sm:gap-4 ${center ? 'justify-center' : ''} transition-all duration-700 delay-300 ${on('opacity-0 translate-y-6', 'opacity-100 translate-y-0')}`}>
              {primary && (
                <Link href={primary.href} className="inline-flex items-center gap-2 bg-gold text-navy font-bold text-sm tracking-wide px-6 py-3.5 sm:px-8 sm:py-4 rounded-md hover:bg-gold-light transition-colors duration-300">
                  {primary.label} <ArrowRight size={16} />
                </Link>
              )}
              {secondary && (
                <Link href={secondary.href} className="inline-flex items-center gap-2 border-2 border-white/50 text-white font-bold text-sm tracking-wide px-6 py-3.5 sm:px-8 sm:py-4 rounded-md hover:border-gold hover:text-gold transition-colors duration-300">
                  {secondary.label}
                </Link>
              )}
            </div>

            {pills.length > 0 && (
              <div className={`flex flex-wrap ${center ? 'justify-center' : ''} gap-3 mt-12 transition-all duration-700 delay-500 ${on('opacity-0 translate-y-6', 'opacity-100 translate-y-0')}`}>
                {pills.map((p) => (
                  <span key={p} className="text-white/70 text-xs font-semibold tracking-wide bg-white/5 border border-white/10 rounded-full px-4 py-2">
                    {p}
                  </span>
                ))}
              </div>
            )}
          </div>

          {!center && Icon && (
            <div className={`hidden lg:flex justify-center transition-all duration-1000 delay-300 ${on('opacity-0 scale-90', 'opacity-100 scale-100')}`}>
              <div className="w-56 h-56 rounded-full border-2 border-gold/60 flex items-center justify-center bg-white/5 animate-float">
                <Icon size={90} strokeWidth={1.3} className="text-gold" />
              </div>
            </div>
          )}
        </div>
      </div>

      {features.length > 0 && (
        <div className="relative z-10 max-w-content mx-auto px-6 pb-10 sm:pb-14 w-full">
          <div className={`grid grid-cols-1 sm:grid-cols-3 gap-6 sm:gap-8 transition-all duration-700 delay-500 ${on('opacity-0 translate-y-6', 'opacity-100 translate-y-0')}`}>
            {features.map(({ label, desc, Icon: FIcon }) => (
              <div key={label} className="flex items-center gap-4">
                <div className="w-14 h-14 rounded-full border-2 border-gold flex items-center justify-center shrink-0 bg-gold/5">
                  <FIcon size={26} strokeWidth={1.8} className="text-gold" />
                </div>
                <div>
                  <p className="text-white font-bold text-base">{label}</p>
                  <p className="text-white/60 text-sm">{desc}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}
    </section>
  );
}

/* ---------- Card grid ---------- */
const COLS = {
  2: 'sm:grid-cols-2',
  3: 'sm:grid-cols-3',
  4: 'sm:grid-cols-2 lg:grid-cols-4',
  '3x': 'sm:grid-cols-2 lg:grid-cols-3',
};

export function CardGrid({ items, cols = 3, dark = false, big = false, center = false }) {
  return (
    <div className={`grid ${COLS[cols]} gap-8`}>
      {items.map(({ title, desc, Icon, code, bullets, href, cta }) => (
        <div
          key={title}
          className={`rounded-xl p-7 transition-all duration-300 ${center ? 'text-center' : ''} ${
            dark
              ? 'bg-white/[0.03] border border-white/10'
              : 'border border-navy/10 hover:border-gold/50 hover:shadow-lg'
          }`}
        >
          {Icon && (
            <Icon size={30} strokeWidth={1.6} className={`${dark ? 'text-gold' : 'text-gold-dark'} ${center ? 'mx-auto' : ''} mb-5`} />
          )}
          {code && (
            <p className={`${big ? 'text-4xl' : 'text-xs tracking-widest'} font-extrabold ${dark ? 'text-gold' : 'text-gold-dark'} mb-3`}>{code}</p>
          )}
          {title && title.trim() && (
            <h3 className={`${dark ? 'text-white' : 'text-navy'} font-bold text-lg mb-3 leading-snug`}>{title}</h3>
          )}
          <p className={`${dark ? 'text-white/55' : 'text-navy/60'} text-sm leading-relaxed`}>{desc}</p>
          {bullets && (
            <ul className="mt-4 space-y-2">
              {bullets.map((b) => (
                <li key={b} className="flex items-start gap-2">
                  <CheckCircle2 size={16} className={`${dark ? 'text-gold' : 'text-gold-dark'} shrink-0 mt-0.5`} />
                  <span className={`${dark ? 'text-white/65' : 'text-navy/65'} text-sm`}>{b}</span>
                </li>
              ))}
            </ul>
          )}
          {href && (
            <Link href={href} className={`mt-5 inline-flex items-center gap-1.5 ${dark ? 'text-gold' : 'text-navy'} text-xs font-bold tracking-wide hover:gap-3 transition-all duration-300`}>
              {cta || 'LEARN MORE'} <ArrowRight size={14} />
            </Link>
          )}
        </div>
      ))}
    </div>
  );
}

/* ---------- Tick list ---------- */
export function CheckList({ items, dark = false }) {
  return (
    <div className="space-y-4">
      {items.map((item) => (
        <div key={item} className="flex items-start gap-3">
          <CheckCircle2 size={22} className={`${dark ? 'text-gold' : 'text-gold-dark'} shrink-0 mt-0.5`} />
          <p className={dark ? 'text-white/70' : 'text-navy/70'}>{item}</p>
        </div>
      ))}
    </div>
  );
}

/* ---------- Numbered steps ---------- */
export function Steps({ steps, dark = false, cols = 3 }) {
  return (
    <div className={`grid ${COLS[cols]} gap-10`}>
      {steps.map((s, i) => (
        <div key={s.title} className="text-center">
          <div className={`w-14 h-14 rounded-full ${dark ? 'bg-gold text-navy' : 'bg-navy text-gold'} font-extrabold text-xl flex items-center justify-center mx-auto mb-5`}>
            {i + 1}
          </div>
          <h3 className={`${dark ? 'text-white' : 'text-navy'} font-bold text-lg mb-3`}>{s.title}</h3>
          <p className={`${dark ? 'text-white/60' : 'text-navy/60'} text-sm leading-relaxed`}>{s.desc}</p>
        </div>
      ))}
    </div>
  );
}

/* ---------- Table ---------- */
export function DataTable({ columns, rows, dark = false }) {
  return (
    <div className={`overflow-x-auto rounded-xl border ${dark ? 'border-white/10' : 'border-navy/10'}`}>
      <table className="w-full text-left text-sm min-w-[640px]">
        <thead className={dark ? 'bg-white/[0.06] text-gold' : 'bg-navy text-gold'}>
          <tr>
            {columns.map((c) => (
              <th key={c} className="px-5 py-4 font-bold tracking-wide text-xs uppercase">{c}</th>
            ))}
          </tr>
        </thead>
        <tbody className={`divide-y ${dark ? 'divide-white/10' : 'divide-navy/10'}`}>
          {rows.map((r) => (
            <tr key={r[0]} className={dark ? 'text-white/70' : 'text-navy/70'}>
              {r.map((cell, i) => (
                <td key={i} className={`px-5 py-4 align-top leading-relaxed ${i === 0 ? (dark ? 'text-white font-bold' : 'text-navy font-bold') : ''}`}>
                  {cell}
                </td>
              ))}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

/* ---------- Instant price panel (sends visitor to /quote) ---------- */
export function QuotePanel({ service, title, intro, fields }) {
  const router = useRouter();
  const [values, setValues] = useState({});

  const onSubmit = (e) => {
    e.preventDefault();
    const params = new URLSearchParams({ service, ...values });
    router.push(`/quote?${params.toString()}`);
  };

  const input = 'w-full border border-navy/15 rounded px-4 py-3 text-sm text-navy bg-white focus:outline-none focus:ring-2 focus:ring-gold transition-shadow';

  return (
    <div className="bg-white border-2 border-gold/50 rounded-2xl shadow-xl p-8 sm:p-10 max-w-5xl mx-auto">
      <div className="mb-8 text-center">
        <p className="text-gold-dark text-sm font-bold tracking-[0.25em] mb-2">INSTANT PRICE</p>
        <h2 className="font-sans text-2xl sm:text-3xl font-extrabold text-navy mb-3">{title}</h2>
        <p className="text-navy/60 text-sm max-w-2xl mx-auto leading-relaxed">{intro}</p>
      </div>
      <form onSubmit={onSubmit} className="grid sm:grid-cols-2 lg:grid-cols-4 gap-5 items-end">
        {fields.map((f) => (
          <div key={f.name}>
            <label className="block text-navy text-xs font-bold tracking-wide mb-2">{f.label}</label>
            {f.options ? (
              <select
                className={input}
                defaultValue=""
                onChange={(e) => setValues((v) => ({ ...v, [f.name]: e.target.value }))}
              >
                <option value="" disabled>Select</option>
                {f.options.map((o) => <option key={o} value={o}>{o}</option>)}
              </select>
            ) : (
              <input
                type="text"
                className={input}
                placeholder={f.placeholder}
                onChange={(e) => setValues((v) => ({ ...v, [f.name]: e.target.value }))}
              />
            )}
          </div>
        ))}
        <button type="submit" className="bg-gold text-navy font-bold text-sm tracking-wide py-3.5 rounded hover:bg-navy hover:text-white transition-colors duration-300 lg:col-start-4">
          GET MY PRICE
        </button>
      </form>
    </div>
  );
}

/* ---------- Stats band ---------- */
export function StatsBand({ stats, dark = true }) {
  return (
    <section className={`${dark ? 'bg-navy-dark border-y border-white/10' : 'bg-white border-t border-navy/5'} py-16`}>
      <div className="max-w-content mx-auto px-6 grid grid-cols-2 lg:grid-cols-4 gap-10">
        {stats.map(({ value, suffix, label, Icon }) => (
          <div key={label} className="flex items-center gap-4">
            <div className="w-14 h-14 rounded-full bg-gold/10 border border-gold/30 flex items-center justify-center shrink-0">
              <Icon size={26} strokeWidth={1.8} className={dark ? 'text-gold' : 'text-gold-dark'} />
            </div>
            <div>
              <Counter
                value={value}
                suffix={suffix}
                className={`text-3xl sm:text-4xl font-extrabold ${dark ? 'text-white' : 'text-navy'} tabular-nums`}
              />
              <p className={`${dark ? 'text-white/55' : 'text-navy/55'} text-xs font-semibold tracking-wide mt-1`}>{label}</p>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}

/* ---------- FAQ accordion ---------- */
export function FaqSection({ eyebrow = 'FAQS', title, faqs }) {
  const [openFaq, setOpenFaq] = useState(0);
  return (
    <section id="faqs" className="bg-white py-24 scroll-mt-24">
      <div className="max-w-content mx-auto px-6 max-w-3xl">
        <div className="text-center mb-14">
          <p className="text-gold-dark text-sm font-bold tracking-[0.3em] mb-3">{eyebrow}</p>
          <h2 className="font-sans text-3xl sm:text-4xl font-extrabold text-navy">{title}</h2>
        </div>
        <div className="space-y-3">
          {faqs.map((item, i) => {
            const isOpen = openFaq === i;
            return (
              <div key={item.q} className={`border rounded-lg overflow-hidden transition-colors duration-300 ${isOpen ? 'border-gold/50 bg-gold/[0.03]' : 'border-navy/10'}`}>
                <button onClick={() => setOpenFaq(isOpen ? -1 : i)} className="w-full flex items-center justify-between gap-4 px-6 py-5 text-left" aria-expanded={isOpen}>
                  <span className="font-bold text-navy text-sm sm:text-base">{item.q}</span>
                  <span className={`shrink-0 w-7 h-7 rounded-full border border-gold flex items-center justify-center transition-transform duration-300 ${isOpen ? 'rotate-45 bg-gold' : ''}`}>
                    <Plus size={14} className={isOpen ? 'text-white' : 'text-gold'} />
                  </span>
                </button>
                <div className={`grid transition-all duration-300 ease-in-out ${isOpen ? 'grid-rows-[1fr] opacity-100' : 'grid-rows-[0fr] opacity-0'}`}>
                  <div className="overflow-hidden">
                    <p className="px-6 pb-5 text-navy/60 text-sm leading-relaxed">{item.a}</p>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}

/* ---------- CTA banner ---------- */
export function CTABanner({ title, text, primary, secondary }) {
  return (
    <section className="bg-navy py-20">
      <div className="max-w-content mx-auto px-6 text-center">
        <h2 className="font-sans text-3xl sm:text-4xl font-extrabold text-white mb-4">{title}</h2>
        <p className="text-white/60 max-w-xl mx-auto mb-8">{text}</p>
        <div className="flex flex-wrap justify-center gap-4">
          <Link href={primary.href} className="inline-flex items-center gap-2 bg-gold text-navy font-bold text-sm tracking-wide px-8 py-4 rounded-md hover:bg-gold-light transition-colors duration-300">
            {primary.label} <ArrowRight size={16} />
          </Link>
          {secondary && (
            <Link href={secondary.href} className="inline-flex items-center gap-2 border-2 border-white/50 text-white font-bold text-sm tracking-wide px-8 py-4 rounded-md hover:border-gold hover:text-gold transition-colors duration-300">
              {secondary.label}
            </Link>
          )}
        </div>
      </div>
    </section>
  );
}

/* =====================================================================
   EPC rating chart: interactive A-G bar graph with an explanation panel.
   Hover or tap a band to see what it means.
   ===================================================================== */
const EPC_BANDS = [
  {
    code: 'A', range: '92 - 100', color: '#008054', width: 38, tag: 'Most efficient',
    summary: 'Exceptional efficiency with the lowest running costs.',
    points: [
      'Typical homes: modern low-carbon builds with heat pumps, solar PV and excellent insulation.',
      'Running costs are a fraction of the national average.',
      'Lettings: exceeds every current and proposed minimum standard.',
    ],
  },
  {
    code: 'B', range: '81 - 91', color: '#19b459', width: 48,
    summary: 'High efficiency, standard for recent new builds.',
    points: [
      'Typical homes: new-build houses and flats built under recent Part L rules.',
      'Low heating bills thanks to good insulation and efficient heating.',
      'Lettings: exceeds today\'s minimum and the proposed 2030 target.',
    ],
  },
  {
    code: 'C', range: '69 - 80', color: '#8dce46', width: 58,
    summary: 'Good efficiency. The proposed future minimum for rentals.',
    points: [
      'Typical homes: well-insulated newer homes and upgraded older properties.',
      'The UK Government has proposed Band C as the rental minimum from 1 October 2030.',
      'Lettings: legal today and ready for the planned change.',
    ],
  },
  {
    code: 'D', range: '55 - 68', color: '#ffd500', width: 68, marker: 'England & Wales average',
    summary: 'The national average. Most homes sit here.',
    points: [
      'Typical homes: upgraded Victorian, Edwardian and post-war properties.',
      'Moderate running costs, with clear room for improvement.',
      'Lettings: legal today, but would need upgrades to meet a Band C minimum.',
    ],
  },
  {
    code: 'E', range: '39 - 54', color: '#fcaa65', width: 78, marker: 'Minimum to let today',
    summary: 'The minimum legal standard for private rentals right now.',
    points: [
      'Typical homes: older properties with limited insulation or dated heating.',
      'Under MEES rules a rental must be at least Band E (England and Wales).',
      'Lettings: legal, but at risk if the minimum is raised.',
    ],
  },
  {
    code: 'F', range: '21 - 38', color: '#ef8023', width: 89,
    summary: 'Below the letting standard. Upgrades or an exemption are needed.',
    points: [
      'Typical homes: solid-wall homes with poor insulation and old heating.',
      'High running costs for tenants.',
      'Lettings: cannot be let unless improved or covered by a registered exemption (penalties up to £5,000).',
    ],
  },
  {
    code: 'G', range: '1 - 20', color: '#e9153b', width: 100, tag: 'Least efficient',
    summary: 'Lowest efficiency and the highest running costs.',
    points: [
      'Typical homes: uninsulated properties with inefficient or electric-only heating.',
      'Needs immediate insulation or heating upgrades.',
      'Lettings: illegal to let without upgrading or a valid exemption.',
    ],
  },
];

export function EpcRatingChart() {
  const [active, setActive] = useState(3); // start on D (national average)
  const band = EPC_BANDS[active];

  return (
    <div className="grid lg:grid-cols-[1.1fr_0.9fr] gap-10 items-start">
      {/* ---- Chart ---- */}
      <div className="bg-white border border-navy/10 rounded-2xl p-6 sm:p-8 shadow-sm">
        <div className="flex items-center justify-between mb-5">
          <p className="text-navy font-bold text-sm tracking-wide">ENERGY EFFICIENCY RATING</p>
          <p className="text-navy/50 text-xs">SAP score (1 to 100)</p>
        </div>
        <p className="text-navy/50 text-xs font-semibold mb-3">Very efficient, lower running costs</p>

        <div className="space-y-2">
          {EPC_BANDS.map((b, i) => {
            const isActive = i === active;
            return (
              <div key={b.code} className="flex items-center gap-3">
                <button
                  type="button"
                  onClick={() => setActive(i)}
                  onMouseEnter={() => setActive(i)}
                  onFocus={() => setActive(i)}
                  aria-pressed={isActive}
                  aria-label={`Band ${b.code}, SAP ${b.range}`}
                  className="relative h-11 text-left transition-all duration-300 focus:outline-none focus-visible:ring-2 focus-visible:ring-gold"
                  style={{
                    width: `${b.width}%`,
                    backgroundColor: b.color,
                    clipPath: 'polygon(0 0, calc(100% - 16px) 0, 100% 50%, calc(100% - 16px) 100%, 0 100%)',
                    opacity: isActive ? 1 : 0.55,
                    transform: isActive ? 'scaleY(1.08)' : 'scaleY(1)',
                  }}
                >
                  <span className="absolute inset-y-0 left-4 flex items-center text-white font-extrabold text-lg drop-shadow">
                    {b.code}
                  </span>
                  <span className="absolute inset-y-0 right-6 flex items-center text-white text-xs font-bold drop-shadow">
                    {b.range}
                  </span>
                </button>
                {b.marker && (
                  <span className="hidden sm:inline-flex items-center gap-1.5 text-navy text-[11px] font-bold bg-gold/15 border border-gold/40 rounded-full px-3 py-1 whitespace-nowrap">
                    <span className="w-1.5 h-1.5 rounded-full bg-gold-dark" />
                    {b.marker}
                  </span>
                )}
              </div>
            );
          })}
        </div>

        <p className="text-navy/50 text-xs font-semibold mt-3">Not efficient, higher running costs</p>

        <div className="mt-6 pt-5 border-t border-navy/10 grid sm:grid-cols-3 gap-4 text-xs">
          <div className="flex items-start gap-2">
            <span className="w-2.5 h-2.5 rounded-full mt-0.5 shrink-0" style={{ backgroundColor: '#8dce46' }} />
            <span className="text-navy/65"><b className="text-navy">Band C</b> proposed rental minimum from 2030</span>
          </div>
          <div className="flex items-start gap-2">
            <span className="w-2.5 h-2.5 rounded-full mt-0.5 shrink-0" style={{ backgroundColor: '#fcaa65' }} />
            <span className="text-navy/65"><b className="text-navy">Band E</b> legal minimum to let today</span>
          </div>
          <div className="flex items-start gap-2">
            <span className="w-2.5 h-2.5 rounded-full mt-0.5 shrink-0" style={{ backgroundColor: '#e9153b' }} />
            <span className="text-navy/65"><b className="text-navy">Bands F and G</b> cannot be let without an exemption</span>
          </div>
        </div>
      </div>

      {/* ---- Explanation panel ---- */}
      <div className="bg-navy-dark rounded-2xl p-8 lg:sticky lg:top-28">
        <div className="flex items-center gap-4 mb-5">
          <div
            className="w-16 h-16 rounded-xl flex items-center justify-center text-white text-3xl font-extrabold shrink-0"
            style={{ backgroundColor: band.color }}
          >
            {band.code}
          </div>
          <div>
            <p className="text-gold text-xs font-bold tracking-widest">SAP SCORE {band.range}</p>
            <p className="text-white font-bold text-lg leading-snug">
              {band.tag || band.marker || `Band ${band.code}`}
            </p>
          </div>
        </div>

        <p className="text-white/80 leading-relaxed mb-5">{band.summary}</p>

        <ul className="space-y-3">
          {band.points.map((p) => (
            <li key={p} className="flex items-start gap-3">
              <CheckCircle2 size={18} className="text-gold shrink-0 mt-0.5" />
              <span className="text-white/65 text-sm leading-relaxed">{p}</span>
            </li>
          ))}
        </ul>

        <div className="flex gap-2 mt-7">
          {EPC_BANDS.map((b, i) => (
            <button
              key={b.code}
              type="button"
              onClick={() => setActive(i)}
              aria-label={`Show band ${b.code}`}
              className={`flex-1 h-9 rounded text-xs font-extrabold text-white transition-all duration-200 ${i === active ? 'ring-2 ring-gold' : 'opacity-60 hover:opacity-100'}`}
              style={{ backgroundColor: b.color }}
            >
              {b.code}
            </button>
          ))}
        </div>
      </div>
    </div>
  );
}
