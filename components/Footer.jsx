'use client';

import Link from 'next/link';
import { Phone, Mail, MapPin, ArrowRight, ShieldCheck } from 'lucide-react';

const PHONE_DISPLAY = '+44 7501 809817';
const PHONE_HREF = 'tel:+447501809817';
const EMAIL = 'info@manchestercertify.co.uk';
const ADDRESS_LINES = ['17 Bromwich Street', 'Bolton, BL2 1JF'];
const MAP_HREF = 'https://www.google.com/maps/search/?api=1&query=17+Bromwich+Street+Bolton+BL2+1JF';

const services = [
  { label: 'EPC Certificates', href: '/services/epc' },
  { label: 'EICR Electrical Reports', href: '/services/eicr' },
  { label: 'Floor Plans', href: '/services/floor-plans' },
  { label: 'Part L Air Testing', href: '/services/compliance' },
  { label: 'Landlord Bundles', href: '/services/compliance' },
  { label: 'All Services', href: '/services' },
];

const company = [
  { label: 'Home', href: '/' },
  { label: 'About Us', href: '/about' },
  { label: 'How It Works', href: '/how-it-works' },
  { label: 'FAQs', href: '/#faqs' },
  { label: 'Contact Us', href: '/contact' },
];

const quick = [
  { label: 'Get a Fixed Price', href: '/quote' },
  { label: 'Book an Appointment', href: '/booking' },
];

const legal = [
  { label: 'Terms & Conditions', href: '/terms' },
  { label: 'Privacy Policy', href: '/privacy' },
  { label: 'Cookie Policy', href: '/cookies' },
  { label: 'Sitemap', href: '/sitemap.xml' },
];

const accreditations = ['Elmhurst Energy', 'Stroma', 'NICEIC', 'NAPIT', 'RICS Standards', 'ATTMA'];

const socials = [
  { label: 'Facebook', short: 'F', href: '#' },
  { label: 'LinkedIn', short: 'in', href: '#' },
  { label: 'Instagram', short: 'IG', href: '#' },
];

export default function Footer() {
  return (
    <footer className="bg-navy">
      {/* ---------- Top call-to-action band ---------- */}
      <div className="border-t border-gold/30 bg-navy-dark">
        <div className="max-w-content mx-auto px-6 py-10 flex flex-col lg:flex-row items-center justify-between gap-6 text-center lg:text-left">
          <div>
            <h3 className="text-white font-extrabold text-2xl leading-tight">Need a certificate? Get your fixed price in 60 seconds.</h3>
            <p className="text-white/55 text-sm mt-2">EPC, EICR, floor plans and air testing, with accredited local specialists.</p>
          </div>
          <div className="flex flex-wrap justify-center gap-3">
            <Link href="/booking" className="inline-flex items-center gap-2 bg-gold text-navy font-bold text-sm tracking-wide px-7 py-3.5 rounded-md hover:bg-gold-light transition-colors duration-300">
              BOOK AN APPOINTMENT <ArrowRight size={16} />
            </Link>
            <Link href="/quote" className="inline-flex items-center gap-2 border-2 border-white/40 text-white font-bold text-sm tracking-wide px-7 py-3.5 rounded-md hover:border-gold hover:text-gold transition-colors duration-300">
              GET A QUOTE
            </Link>
          </div>
        </div>
      </div>

      {/* ---------- Main columns ---------- */}
      <div className="max-w-content mx-auto px-6 pt-16 pb-12 grid sm:grid-cols-2 lg:grid-cols-[1.4fr_0.9fr_0.9fr_1.2fr] gap-12">
        {/* Brand */}
        <div>
          <Link href="/" className="flex items-center gap-2 mb-5" aria-label="Manchester Certify home">
            <svg width="30" height="30" viewBox="0 0 40 40" fill="none">
              <path d="M4 36V16L12 10V36" stroke="#D69C4D" strokeWidth="2.2" strokeLinejoin="round" />
              <path d="M12 36V6L20 2V36" stroke="#D69C4D" strokeWidth="2.2" strokeLinejoin="round" />
              <path d="M20 36V10L28 4V36" stroke="#D69C4D" strokeWidth="2.2" strokeLinejoin="round" />
              <path d="M28 36V14L36 8V36" stroke="#D69C4D" strokeWidth="2.2" strokeLinejoin="round" />
              <line x1="2" y1="36" x2="38" y2="36" stroke="#D69C4D" strokeWidth="2.2" />
            </svg>
            <span>
              <span className="block text-white text-lg font-bold tracking-wide leading-none">MANCHESTER</span>
              <span className="block text-gold text-xs font-semibold tracking-[0.2em] leading-none mt-1">CERTIFY</span>
            </span>
          </Link>
          <p className="text-white/55 text-sm leading-relaxed mb-6 max-w-sm">
            Accredited property compliance and certification across the UK. Fixed-price EPCs, EICRs, RICS floor plans and Part L air testing, delivered by vetted local specialists.
          </p>

          <div className="flex gap-3 mb-8">
            {socials.map((s) => (
              <a key={s.label} href={s.href} aria-label={s.label} className="w-10 h-10 rounded-full border border-white/20 flex items-center justify-center text-white/70 hover:border-gold hover:text-gold hover:bg-gold/10 transition-colors duration-200 text-xs font-bold">
                {s.short}
              </a>
            ))}
          </div>

          <div className="rounded-xl border border-gold/30 bg-gold/[0.05] p-5 max-w-sm">
            <p className="text-white font-bold text-sm mb-1">Are you an accredited assessor?</p>
            <p className="text-white/55 text-xs leading-relaxed mb-4">
              Join our network of EPC, EICR and floor plan specialists and receive regular local work.
            </p>
            <div className="flex flex-wrap gap-3">
              <Link href="/assessor/apply" className="inline-flex items-center gap-2 bg-gold text-navy font-bold text-xs tracking-wide px-5 py-2.5 rounded hover:bg-gold-light transition-colors duration-200">
                Become an Assessor
              </Link>
              <Link href="/assessor/login" className="inline-flex items-center gap-2 border border-white/30 text-white/80 font-semibold text-xs tracking-wide px-5 py-2.5 rounded hover:border-gold hover:text-gold transition-colors duration-200">
                Assessor Login
              </Link>
            </div>
          </div>
        </div>

        {/* Services */}
        <FooterCol title="Our Services" items={services} />

        {/* Company + quick links */}
        <div className="space-y-10">
          <FooterCol title="See More" items={company} />
          <FooterCol title="Useful Links" items={quick} />
        </div>

        {/* Let's talk */}
        <div>
          <h4 className="text-white font-bold text-sm tracking-[0.15em] mb-5">LET&apos;S TALK</h4>
          <ul className="space-y-5">
            <li>
              <a href={PHONE_HREF} className="flex items-start gap-3 group">
                <span className="w-10 h-10 rounded-full bg-gold/10 border border-gold/30 flex items-center justify-center shrink-0">
                  <Phone size={17} className="text-gold" />
                </span>
                <span>
                  <span className="block text-white/45 text-xs mb-0.5">Call or WhatsApp</span>
                  <span className="block text-white font-semibold text-sm group-hover:text-gold transition-colors duration-200">{PHONE_DISPLAY}</span>
                </span>
              </a>
            </li>
            <li>
              <a href={`mailto:${EMAIL}`} className="flex items-start gap-3 group">
                <span className="w-10 h-10 rounded-full bg-gold/10 border border-gold/30 flex items-center justify-center shrink-0">
                  <Mail size={17} className="text-gold" />
                </span>
                <span>
                  <span className="block text-white/45 text-xs mb-0.5">Email us</span>
                  <span className="block text-white font-semibold text-sm break-all group-hover:text-gold transition-colors duration-200">{EMAIL}</span>
                </span>
              </a>
            </li>
            <li>
              <a href={MAP_HREF} target="_blank" rel="noopener noreferrer" className="flex items-start gap-3 group">
                <span className="w-10 h-10 rounded-full bg-gold/10 border border-gold/30 flex items-center justify-center shrink-0">
                  <MapPin size={17} className="text-gold" />
                </span>
                <span>
                  <span className="block text-white/45 text-xs mb-0.5">Visit us</span>
                  <span className="block text-white font-semibold text-sm leading-snug group-hover:text-gold transition-colors duration-200">
                    {ADDRESS_LINES[0]}<br />{ADDRESS_LINES[1]}
                  </span>
                </span>
              </a>
            </li>
          </ul>
        </div>
      </div>

      {/* ---------- Accreditation strip ---------- */}
      <div className="border-t border-white/10">
        <div className="max-w-content mx-auto px-6 py-7 flex flex-col lg:flex-row items-center justify-between gap-5">
          <p className="flex items-center gap-2 text-white/60 text-xs font-bold tracking-[0.15em]">
            <ShieldCheck size={16} className="text-gold" /> ACCREDITED &amp; INSURED SPECIALISTS
          </p>
          <div className="flex flex-wrap justify-center gap-2.5">
            {accreditations.map((a) => (
              <span key={a} className="text-white/60 text-[11px] font-semibold tracking-wide border border-white/15 rounded-full px-3.5 py-1.5">
                {a}
              </span>
            ))}
          </div>
        </div>
      </div>

      {/* ---------- Bottom bar ---------- */}
      <div className="border-t border-white/10 bg-navy-dark">
        <div className="max-w-content mx-auto px-6 py-5 flex flex-col md:flex-row justify-between items-center gap-3 text-white/40 text-xs">
          <p>&copy; {new Date().getFullYear()} Manchester Certify. All rights reserved.</p>
          <ul className="flex flex-wrap justify-center gap-x-6 gap-y-2">
            {legal.map((l) => (
              <li key={l.label}>
                <Link href={l.href} className="hover:text-gold transition-colors duration-200">{l.label}</Link>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </footer>
  );
}

function FooterCol({ title, items }) {
  return (
    <div>
      <h4 className="text-white font-bold text-sm tracking-[0.15em] mb-5">{title.toUpperCase()}</h4>
      <ul className="space-y-3">
        {items.map((item) => (
          <li key={item.label}>
            <Link href={item.href} className="group inline-flex items-center gap-2 text-white/60 text-sm hover:text-gold transition-colors duration-200">
              <span className="w-1 h-1 rounded-full bg-gold/60 group-hover:w-2 transition-all duration-200" />
              {item.label}
            </Link>
          </li>
        ))}
      </ul>
    </div>
  );
}
