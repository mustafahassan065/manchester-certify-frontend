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
    <section className="bg-white py-24">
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
