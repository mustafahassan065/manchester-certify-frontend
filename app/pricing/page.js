'use client';

import { useEffect, useState } from 'react';
import Link from 'next/link';
import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';
import {
  ArrowRight, PoundSterling, ShieldCheck, Clock, MapPin, Info,
  Plus, FileText, Users, Building2, Home,
} from 'lucide-react';

const pricingData = [
  { location: 'Greater London', studio: '£34', twoBeds: '£64', fourBeds: '£69' },
  { location: 'Manchester', studio: '£36', twoBeds: '£59', fourBeds: '£67' },
  { location: 'Birmingham', studio: '£36', twoBeds: '£59', fourBeds: '£67' },
  { location: 'Liverpool', studio: '£36', twoBeds: '£59', fourBeds: '£65' },
  { location: 'Leeds', studio: '£36', twoBeds: '£49', fourBeds: '£59' },
  { location: 'Sheffield', studio: '£36', twoBeds: '£49', fourBeds: '£59' },
  { location: 'Cardiff', studio: '£55', twoBeds: '£67', fourBeds: '£75' },
  { location: 'Bristol', studio: '£59', twoBeds: '£64', fourBeds: '£69' },
  { location: 'Edinburgh', studio: '£67', twoBeds: '£75', fourBeds: '£84' },
  { location: 'Newcastle', studio: '£36', twoBeds: '£67', fourBeds: '£69' },
];

const highlights = [
  { title: 'Fixed, Upfront Pricing', desc: 'The exact fee is shown before you confirm — no hidden add-ons or surprise invoices.', Icon: PoundSterling },
  { title: 'Admin-Backed Accuracy', desc: 'All prices are managed directly from the Admin Panel by location, property type and bedroom count.', Icon: ShieldCheck },
  { title: 'Nationwide Coverage', desc: 'Fixed prices across Greater London, Manchester, Birmingham, Liverpool, Leeds, Sheffield, Cardiff, Bristol, Edinburgh and Newcastle.', Icon: MapPin },
  { title: '24-48hr Turnaround', desc: 'Digital certificates and reports delivered to your inbox within 24-48 hours of the visit.', Icon: Clock },
];

const faqs = [
  { q: 'Why do prices vary by location?', a: 'Pricing reflects local assessor availability, travel distances and demand in each city. The Admin Panel updates these figures live for each service, so the price you see is the price you pay.' },
  { q: 'What is included in the listed price?', a: 'The listed price covers the assessment, the digital certificate or report, and lodging on the relevant register (where applicable). No hidden admin fees are added at checkout.' },
  { q: 'Can I get a discount for multiple properties?', a: 'Yes. Portfolio landlords and letting agents booking multiple properties can request a bundle quote — combining EPC, EICR and floor plans typically saves up to 15%.' },
  { q: 'Do commercial properties use the same pricing table?', a: 'No. Commercial EPCs, EICRs and air tightness testing are priced separately based on floor area and building complexity. Use our quote form for a tailored figure.' },
  { q: 'How do I confirm my exact price?', a: 'Select your service, enter your postcode and property details on the booking page — the live Admin-backed price for your location will appear before you confirm.' },
];

export default function PricingPage() {
  const [mounted, setMounted] = useState(false);
  const [openFaq, setOpenFaq] = useState(0);
  useEffect(() => setMounted(true), []);

  return (
    <>
      <Navbar />
      <main>
        {/* HERO */}
        <section className="relative bg-navy pt-32 pb-0 overflow-hidden min-h-[92vh] flex items-center">
          <div className="absolute inset-0 z-0">
            <img
              src="https://images.unsplash.com/photo-1657700819262-18792be64208?fm=jpg&q=80&w=2600&auto=format&fit=crop"
              alt="Manchester skyline"
              className="w-full h-full object-cover"
            />
            <div className="absolute inset-0 bg-navy/65" />
            <div className="absolute inset-0 bg-gradient-to-t from-navy via-navy/10 to-transparent" />
          </div>
          <div className="relative z-10 max-w-content mx-auto px-6 text-center">
            <p className={`text-gold text-sm font-bold tracking-[0.3em] mb-5 transition-all duration-700 ${mounted ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-4'}`}>
              REGIONAL PRICING GUIDE
            </p>
            <h1 className={`font-sans text-4xl sm:text-5xl lg:text-[3.6rem] font-extrabold text-white mb-6 leading-tight transition-all duration-700 delay-100 ${mounted ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-6'}`}>
              Transparent, Fixed Pricing<br /><span className="text-gold">Across the UK</span>
            </h1>
            <p className={`text-white/85 text-lg max-w-2xl mx-auto mb-9 leading-relaxed transition-all duration-700 delay-200 ${mounted ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-6'}`}>
              Because all pricing is managed directly from the Admin Panel by location, property
              type, and bedroom count, there are no separate pricing pages or hidden fees. Each
              service page displays the regional pricing guide table populated from Admin — below
              is the benchmark location pricing structure for Domestic EPCs.
            </p>
            <div className={`flex flex-wrap justify-center gap-4 mb-14 transition-all duration-700 delay-300 ${mounted ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-6'}`}>
              <Link href="/booking" className="inline-flex items-center gap-2 bg-gold text-navy font-bold text-sm tracking-wide px-8 py-4 rounded-md hover:bg-gold-light transition-colors duration-300">
                CHECK YOUR LOCAL PRICE <ArrowRight size={16} />
              </Link>
              <Link href="/quote" className="inline-flex items-center gap-2 border-2 border-white/50 text-white font-bold text-sm tracking-wide px-8 py-4 rounded-md hover:border-gold hover:text-gold transition-colors duration-300">
                GET A QUOTE
              </Link>
            </div>
          </div>
        </section>

        {/* HIGHLIGHTS */}
        <section className="bg-white py-24">
          <div className="max-w-content mx-auto px-6">
            <div className="text-center max-w-xl mx-auto mb-16">
              <p className="text-gold-dark text-sm font-bold tracking-[0.25em] mb-3">WHY OUR PRICING WORKS</p>
              <h2 className="font-sans text-3xl sm:text-4xl font-extrabold text-navy">No Surprises, Ever</h2>
            </div>
            <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-8">
              {highlights.map(({ title, desc, Icon }) => (
                <div key={title} className="border border-navy/10 rounded-xl p-7 hover:border-gold/50 hover:shadow-lg transition-all duration-300">
                  <Icon size={30} strokeWidth={1.6} className="text-gold-dark mb-5" />
                  <h3 className="text-navy font-bold text-lg mb-3">{title}</h3>
                  <p className="text-navy/60 text-sm leading-relaxed">{desc}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* PRICING TABLE */}
        <section className="bg-white py-24 border-t border-navy/5">
          <div className="max-w-content mx-auto px-6">
            <div className="text-center max-w-2xl mx-auto mb-16">
              <p className="text-gold-dark text-sm font-bold tracking-[0.25em] mb-3">DOMESTIC EPC PRICING</p>
              <h2 className="font-sans text-3xl sm:text-4xl font-extrabold text-navy mb-5">
                Benchmark Location Pricing
              </h2>
              <p className="text-navy/60 leading-relaxed">
                Admin updates these figures live for each service. The table below shows the
                benchmark structure for Domestic EPCs by location and property size.
              </p>
            </div>

            <div className="overflow-x-auto rounded-2xl border border-navy/10 shadow-sm">
              <table className="w-full min-w-[640px] text-left border-collapse">
                <thead>
                  <tr className="bg-navy text-white">
                    <th className="px-6 py-5 text-sm font-bold tracking-wide">Location</th>
                    <th className="px-6 py-5 text-sm font-bold tracking-wide">Studio</th>
                    <th className="px-6 py-5 text-sm font-bold tracking-wide">Up to 2 Beds</th>
                    <th className="px-6 py-5 text-sm font-bold tracking-wide">Up to 4 Beds</th>
                  </tr>
                </thead>
                <tbody>
                  {pricingData.map((row, i) => (
                    <tr
                      key={row.location}
                      className={`border-t border-navy/10 transition-colors duration-200 hover:bg-gold/[0.04] ${
                        i % 2 === 0 ? 'bg-white' : 'bg-navy/[0.02]'
                      }`}
                    >
                      <td className="px-6 py-4 text-navy font-bold text-sm">{row.location}</td>
                      <td className="px-6 py-4 text-navy/70 text-sm tabular-nums">{row.studio}</td>
                      <td className="px-6 py-4 text-navy/70 text-sm tabular-nums">{row.twoBeds}</td>
                      <td className="px-6 py-4 text-navy/70 text-sm tabular-nums">{row.fourBeds}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>

            <div className="flex items-start gap-3 mt-6 max-w-3xl">
              <Info size={20} className="text-gold-dark shrink-0 mt-0.5" />
              <p className="text-navy/60 text-sm leading-relaxed">
                Prices shown are benchmark domestic EPC rates and are updated dynamically from
                the Admin Panel per service. Commercial EPCs, EICRs, floor plans and air tightness
                testing are priced separately based on property type and complexity.
              </p>
            </div>
          </div>
        </section>

        {/* SERVICE-SPECIFIC NOTES */}
        <section className="bg-navy-dark py-24">
          <div className="max-w-content mx-auto px-6">
            <div className="text-center max-w-xl mx-auto mb-16">
              <p className="text-gold text-sm font-bold tracking-[0.3em] mb-3">BY SERVICE</p>
              <h2 className="font-sans text-3xl sm:text-4xl font-extrabold text-white">How Each Service Is Priced</h2>
            </div>
            <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-8">
              {[
                { title: 'EPC Certificates', desc: 'Priced by location, property type and bedroom count — as shown in the benchmark table above.', Icon: Home },
                { title: 'EICR Reports', desc: 'Priced by number of circuits and property size. Fixed fee includes testing, classification and digital certificate.', Icon: ShieldCheck },
                { title: 'Floor Plans', desc: 'Priced per property for 2D standard plans; 3D, furnished and planning-grade formats quoted separately.', Icon: FileText },
                { title: 'Part L Air Testing', desc: 'Priced by building envelope area and complexity. Bundle pricing available with compliance packages.', Icon: Building2 },
              ].map(({ title, desc, Icon }) => (
                <div key={title} className="bg-white/[0.03] border border-white/10 rounded-xl p-7">
                  <Icon size={30} strokeWidth={1.6} className="text-gold mb-5" />
                  <h3 className="text-white font-bold text-lg mb-3">{title}</h3>
                  <p className="text-white/55 text-sm leading-relaxed">{desc}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* FAQ */}
        <section className="bg-white py-24">
          <div className="max-w-content mx-auto px-6 max-w-3xl">
            <div className="text-center mb-14">
              <p className="text-gold-dark text-sm font-bold tracking-[0.3em] mb-3">FAQS</p>
              <h2 className="font-sans text-3xl sm:text-4xl font-extrabold text-navy">Pricing Questions Answered</h2>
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
              Get Your Exact Price in Under Two Minutes
            </h2>
            <p className="text-white/60 max-w-xl mx-auto mb-8">
              Enter your postcode and property details to see the live, Admin-backed price for
              your location before you book.
            </p>
            <div className="flex flex-wrap justify-center gap-4">
              <Link href="/booking" className="inline-flex items-center gap-2 bg-gold text-navy font-bold text-sm tracking-wide px-8 py-4 rounded-md hover:bg-gold-light transition-colors duration-300">
                BOOK AN APPOINTMENT <ArrowRight size={16} />
              </Link>
              <Link href="/contact" className="inline-flex items-center gap-2 border-2 border-white/50 text-white font-bold text-sm tracking-wide px-8 py-4 rounded-md hover:border-gold hover:text-gold transition-colors duration-300">
                CONTACT US
              </Link>
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </>
  );
}