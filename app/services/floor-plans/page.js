'use client';

import { useEffect, useRef, useState } from 'react';
import Link from 'next/link';
import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';
import {
  CheckCircle2, ArrowRight, LayoutGrid, Home, Ruler, Building,
  Plus, Users, FileCheck, Clock,
} from 'lucide-react';

function Counter({ value, suffix }) {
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
              setCount(Math.floor(eased * value));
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
  }, [value]);

  return (
    <span ref={ref} className="text-3xl sm:text-4xl font-extrabold text-white tabular-nums">
      {count}{suffix}
    </span>
  );
}

const included = [
  '2D floor plans to RICS measuring standards',
  'Accurate room dimensions and total floor area (sq ft / sq m)',
  'Compass orientation and furniture layout on request',
  'High-resolution files ready for property listings',
  'Fast turnaround, most plans delivered within 48 hours',
];

const whoNeeds = [
  { title: 'Estate Agents', desc: 'Listing-ready floor plans that help properties sell and let faster.', Icon: Home },
  { title: 'Landlords', desc: 'Clear layouts for marketing lettings and satisfying tenant enquiries.', Icon: Building },
  { title: 'Homeowners', desc: 'Planning a renovation or extension? Start with an accurate as-built plan.', Icon: Ruler },
];

const formats = [
  { title: '2D Marketing Plans', desc: 'Portal studies show listings with a clear floor plan generate up to 30% more buyer and tenant enquiries.' },
  { title: '3D Furnished Plans', desc: 'Finished PNG, JPG, and vector PDF files emailed within 24 to 48 hours.' },
  { title: 'Council HMO Licensing Floor Plans', desc: 'Verifying statutory 6.51 m2 single and 10.22 m2 double bedroom minimums, FD30s fire doors, and smoke alarms.' },
  { title: 'HM Land Registry Practice Guide 40 Lease Plans', desc: '1:100/1:200 scale with 1:1250 OS location map.' },
];

const steps = [
  { title: 'Book a Survey', desc: 'Arrange a convenient time for our surveyor to measure your property.' },
  { title: 'On-Site Measuring', desc: 'Laser measurement of every room, typically 20-40 minutes.' },
  { title: 'Plan Delivered', desc: 'Your finished floor plan lands in your inbox, ready to use.' },
];

const stats = [
  { value: 250, suffix: '+', label: 'Floor Plans Delivered', Icon: FileCheck },
  { value: 24, suffix: '-48hrs', label: 'Avg. Turnaround', Icon: Clock },
  { value: 80, suffix: '+', label: 'Agents Served', Icon: Users },
  { value: 100, suffix: '%', label: 'RICS Standard', Icon: Ruler },
];

const faqs = [
  { q: 'How long does a floor plan survey take on-site?', a: 'Laser measuring takes 20 to 40 minutes for an average 1 to 4 bedroom home, with finished PNG, JPG, and vector PDF files emailed within 24 to 48 hours.' },
  { q: 'What does RICS Property Measurement (GIA / IPMS) compliance mean?', a: 'It guarantees that internal floor areas, garages, and restricted head-height zones under 1.5m are measured consistently to Royal Institution of Chartered Surveyors standards.' },
  { q: 'Can I combine a Floor Plan and an EPC in one appointment?', a: 'Yes. Our surveyor completes both during a single 45-minute visit, saving you money and ensuring your Rightmove floor area matches your EPC certificate.' },
  { q: 'Do your HMO floor plans meet local council licensing rules?', a: 'Yes. Every HMO plan plots exact bedroom square metres, ceiling heights, fire escape routes, FD30s doors, emergency lighting, and interlinked detectors.' },
  { q: 'Do you provide editable CAD (.dwg) files and agency branding?', a: 'Yes. Custom estate agency logos and colours are included at no extra cost, and editable AutoCAD (.dwg / .dxf) files can be added during booking.' },
];

export default function FloorPlansPage() {
  const [mounted, setMounted] = useState(false);
  const [openFaq, setOpenFaq] = useState(0);
  useEffect(() => setMounted(true), []);

  return (
    <>
      <Navbar />
      <main>
        {/* HERO */}
<section className="relative bg-navy pt-32 pb-0 overflow-hidden min-h-[92vh] flex flex-col">
  <div className="absolute inset-0 z-0">
    <img
      src="https://images.unsplash.com/photo-1608303588026-884930af2559?fm=jpg&q=80&w=2600&auto=format&fit=crop"
      alt="Architectural blueprints on a desk"
      className="w-full h-full object-cover"
    />
    <div className="absolute inset-0 bg-navy/65" />
    <div className="absolute inset-0 bg-gradient-to-t from-navy via-navy/10 to-transparent" />
  </div>

  <div className="relative z-10 flex-1 flex items-center max-w-content mx-auto px-6 w-full">
    <div className="grid lg:grid-cols-[1.15fr_0.85fr] gap-14 items-center w-full">
      <div>
        <p className={`text-gold text-sm font-bold tracking-[0.3em] mb-5 transition-all duration-700 ${mounted ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-4'}`}>
          FLOOR PLAN SERVICES
        </p>
        <h1 className={`font-sans text-4xl sm:text-5xl lg:text-[3.6rem] font-extrabold text-white mb-6 leading-tight transition-all duration-700 delay-100 ${mounted ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-6'}`}>
          Accurate, Laser-Measured RICS Floor Plans
          <br />
          <span className="text-gold">That Sell &amp; Let Properties Faster</span>
        </h1>
        <p className={`text-white/85 text-lg max-w-xl mb-9 leading-relaxed transition-all duration-700 delay-200 ${mounted ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-6'}`}>
          A RICS-standard floor plan is a precision, laser-measured architectural scale diagram showing room dimensions, layout flow, window and door orientation, and total Gross Internal Area (GIA) in square metres and square feet. Portal studies show listings with a clear floor plan generate up to 30% more buyer and tenant enquiries. Our surveyors produce four formats within 24 to 48 hours (with dynamic regional pricing managed in Admin).
        </p>

        <div className={`flex flex-wrap gap-4 transition-all duration-700 delay-300 ${mounted ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-6'}`}>
          <Link href="/booking" className="inline-flex items-center gap-2 bg-gold text-navy font-bold text-sm tracking-wide px-8 py-4 rounded-md hover:bg-gold-light transition-colors duration-300">
            BOOK AN APPOINTMENT <ArrowRight size={16} />
          </Link>
          <Link href="/quote" className="inline-flex items-center gap-2 border-2 border-white/50 text-white font-bold text-sm tracking-wide px-8 py-4 rounded-md hover:border-gold hover:text-gold transition-colors duration-300">
            GET A QUOTE
          </Link>
        </div>
      </div>

      <div className={`hidden lg:flex justify-center transition-all duration-1000 delay-300 ${mounted ? 'opacity-100 scale-100' : 'opacity-0 scale-90'}`}>
        <div className="w-56 h-56 rounded-full border-2 border-gold/60 flex items-center justify-center bg-white/5 animate-float">
          <LayoutGrid size={90} strokeWidth={1.3} className="text-gold" />
        </div>
      </div>
    </div>
  </div>

  {/* Feature strip, plain, dominant icon + text, no card background */}
  <div className="relative z-10 max-w-content mx-auto px-6 pb-14">
    <div
      className={`grid sm:grid-cols-3 gap-8 transition-all duration-700 delay-500 ${
        mounted ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-6'
      }`}
    >
      {[
        { label: 'RICS Standard', desc: 'Precise, industry-compliant measuring', Icon: Ruler },
        { label: '2D & 3D Options', desc: 'Furnished renders available on request', Icon: LayoutGrid },
        { label: '48hr Delivery', desc: 'High-res files ready for listings', Icon: Home },
      ].map(({ label, desc, Icon }) => (
        <div key={label} className="flex items-center gap-4">
          <div className="w-14 h-14 rounded-full border-2 border-gold flex items-center justify-center shrink-0 bg-gold/5">
            <Icon size={26} strokeWidth={1.8} className="text-gold" />
          </div>
          <div>
            <p className="text-white font-bold text-base">{label}</p>
            <p className="text-white/60 text-sm">{desc}</p>
          </div>
        </div>
      ))}
    </div>
  </div>
</section>

        {/* WHAT'S INCLUDED */}
        <section className="bg-white py-24">
          <div className="max-w-content mx-auto px-6 grid lg:grid-cols-2 gap-16 items-center">
            <div>
              <p className="text-gold-dark text-sm font-bold tracking-[0.25em] mb-3">WHAT'S INCLUDED</p>
              <h2 className="font-sans text-3xl sm:text-4xl font-extrabold text-navy leading-tight mb-6">
                Listing-Ready Plans, Every Time
              </h2>
              <div className="space-y-4">
                {included.map((item) => (
                  <div key={item} className="flex items-start gap-3">
                    <CheckCircle2 size={22} className="text-gold-dark shrink-0 mt-0.5" />
                    <p className="text-navy/70">{item}</p>
                  </div>
                ))}
              </div>
            </div>
            <div className="bg-navy-dark rounded-2xl p-10">
              <LayoutGrid size={32} className="text-gold mb-4" />
              <h3 className="text-white font-bold text-2xl mb-3">Bundle &amp; Save</h3>
              <p className="text-white/60 mb-6 leading-relaxed">
                Combine your floor plan with an EPC or EICR booking and save on our full compliance package.
              </p>
              <Link href="/services/compliance" className="inline-flex items-center gap-2 bg-gold text-navy font-bold text-sm tracking-wide px-6 py-3.5 rounded hover:bg-gold-light transition-colors duration-200">
                VIEW COMPLIANCE PACKAGE <ArrowRight size={16} />
              </Link>
            </div>
          </div>
        </section>

        {/* FORMATS */}
        <section className="bg-white py-24 border-t border-navy/5">
          <div className="max-w-content mx-auto px-6">
            <div className="text-center max-w-xl mx-auto mb-16">
              <p className="text-gold-dark text-sm font-bold tracking-[0.25em] mb-3">CHOOSE YOUR FORMAT</p>
              <h2 className="font-sans text-3xl sm:text-4xl font-extrabold text-navy">Plans Built Around Your Needs</h2>
            </div>
            <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-8">
              {formats.map((f) => (
                <div key={f.title} className="border border-navy/10 rounded-xl p-7">
                  <h3 className="text-navy font-bold text-lg mb-3">{f.title}</h3>
                  <p className="text-navy/60 text-sm leading-relaxed">{f.desc}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* WHO NEEDS IT */}
        <section className="bg-navy-dark py-24">
          <div className="max-w-content mx-auto px-6">
            <div className="text-center max-w-xl mx-auto mb-16">
              <p className="text-gold text-sm font-bold tracking-[0.3em] mb-3">WHO NEEDS A FLOOR PLAN</p>
              <h2 className="font-sans text-3xl sm:text-4xl font-extrabold text-white">Is This Service For You?</h2>
            </div>
            <div className="grid sm:grid-cols-3 gap-8">
              {whoNeeds.map(({ title, desc, Icon }) => (
                <div key={title} className="bg-white/[0.03] border border-white/10 rounded-xl p-7">
                  <Icon size={30} strokeWidth={1.6} className="text-gold mb-5" />
                  <h3 className="text-white font-bold text-lg mb-3">{title}</h3>
                  <p className="text-white/55 text-sm leading-relaxed">{desc}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* PROCESS */}
        <section className="bg-white py-24">
          <div className="max-w-content mx-auto px-6">
            <div className="text-center max-w-xl mx-auto mb-16">
              <p className="text-gold-dark text-sm font-bold tracking-[0.25em] mb-3">THE PROCESS</p>
              <h2 className="font-sans text-3xl sm:text-4xl font-extrabold text-navy">Three Simple Steps</h2>
            </div>
            <div className="grid sm:grid-cols-3 gap-8">
              {steps.map((s, i) => (
                <div key={s.title} className="text-center">
                  <div className="w-14 h-14 rounded-full bg-navy text-gold font-extrabold text-xl flex items-center justify-center mx-auto mb-5">
                    {i + 1}
                  </div>
                  <h3 className="text-navy font-bold text-lg mb-3">{s.title}</h3>
                  <p className="text-navy/60 text-sm leading-relaxed">{s.desc}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* STATS */}
                <section className="bg-navy-dark py-20 border-y border-white/10">
                  <div className="max-w-content mx-auto px-6 grid grid-cols-2 lg:grid-cols-4 gap-10">
                    {stats.map(({ value, suffix, label, Icon }) => (
                      <div key={label} className="flex items-center gap-4">
                        <div className="w-14 h-14 rounded-full bg-gold/10 border border-gold/30 flex items-center justify-center shrink-0">
                          <Icon size={26} strokeWidth={1.8} className="text-gold-dark" />
                        </div>
                        <div>
                          <Counter value={value} suffix={suffix} />
                          <p className="text-white/55 text-xs font-semibold tracking-wide mt-1">{label}</p>
                        </div>
                      </div>
                    ))}
                  </div>
                </section>

                {/* FAQ */}
                <section className="bg-white py-24">
                          <div className="max-w-content mx-auto px-6 max-w-3xl">
                            <div className="text-center mb-14">
                              <p className="text-gold-dark text-sm font-bold tracking-[0.3em] mb-3">FAQS</p>
                              <h2 className="font-sans text-3xl sm:text-4xl font-extrabold text-navy">Frequently Asked Questions About Floor Plans</h2>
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

        {/* CTA BANNER */}
        <section className="bg-navy py-20">
          <div className="max-w-content mx-auto px-6 text-center">
            <h2 className="font-sans text-3xl sm:text-4xl font-extrabold text-white mb-4">
              Get a Floor Plan That Does Your Listing Justice
            </h2>
            <p className="text-white/60 max-w-xl mx-auto mb-8">
              Book a measuring survey and have your plan ready within 48 hours.
            </p>
            <Link href="/booking" className="inline-flex items-center gap-2 bg-gold text-navy font-bold text-sm tracking-wide px-8 py-4 rounded-md hover:bg-gold-light transition-colors duration-300">
              BOOK AN APPOINTMENT <ArrowRight size={16} />
            </Link>
          </div>
        </section>
      </main>
      <Footer />
    </>
  );
}