'use client';

import { useEffect, useState } from 'react';
import Link from 'next/link';
import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';
import {
  SectionHead, CardGrid, CheckList, Steps, DataTable, StatsBand, FaqSection, CTABanner,
} from '@/components/PageParts';
import {
  ShieldCheck, Clock, PoundSterling, Headset, Home, Zap, LayoutGrid,
  Wind, Users, FileText, Building2, Star, ArrowRight, Phone, Mail, MapPin,
  KeyRound, Gavel, Building, Ruler, Send, CheckCircle2, Loader2,
} from 'lucide-react';

/* ---------- Data ---------- */
const services = [
  { slug: 'epc', code: 'EPC', title: 'Energy Performance Certificates', desc: 'Legally required before marketing any residential or commercial property for sale or rent. Elmhurst and Stroma assessors lodge your 10-year certificate on the GOV.UK register within 24 to 48 hours.', Icon: Home },
  { slug: 'eicr', code: 'EICR', title: 'Electrical Installation Condition Reports', desc: 'Mandatory every 5 years for private rented homes and HMOs. NICEIC-registered electricians test wiring, consumer units, earthing and RCD protection to BS 7671 (18th Edition).', Icon: Zap },
  { slug: 'floor-plans', code: 'FLOOR PLAN', title: 'Floor Plan Services', desc: 'Laser-measured 2D marketing plans, 3D furnished renders, council HMO licensing plans and HM Land Registry lease plans drawn to RICS standards.', Icon: LayoutGrid },
  { slug: 'compliance', code: 'AIR TESTING', title: 'Part L Air Leakage Testing', desc: 'Calibrated blower door testing at 50 Pascals for Building Regulations Approved Document L sign-off, plus multi-service Landlord Compliance Bundles.', Icon: Wind },
];

const accreditations = ['Elmhurst Energy', 'Stroma', 'NICEIC', 'NAPIT', 'RICS Standards', 'ATTMA'];

const tiles = [
  { title: 'Domestic EPC', desc: 'Houses and flats for sale or let.', Icon: Home, href: '/services/epc' },
  { title: 'Commercial EPC (SBEM)', desc: 'Offices, shops, warehouses and mixed use.', Icon: Building2, href: '/services/epc' },
  { title: 'Landlord EICR', desc: '5-year electrical safety report for rentals.', Icon: Zap, href: '/services/eicr' },
  { title: 'Homeowner EICR', desc: '10-year electrical health check.', Icon: ShieldCheck, href: '/services/eicr' },
  { title: '2D & 3D Floor Plans', desc: 'Listing-ready, RICS standard.', Icon: LayoutGrid, href: '/services/floor-plans' },
  { title: 'HMO Licensing Plans', desc: 'Council-ready room and fire layouts.', Icon: Building, href: '/services/floor-plans' },
  { title: 'Land Registry Lease Plans', desc: 'Practice Guide 40 compliant plans.', Icon: Ruler, href: '/services/floor-plans' },
  { title: 'Part L Air Testing', desc: 'New build and commercial blower door tests.', Icon: Wind, href: '/services/compliance' },
  { title: 'Compliance Bundles', desc: 'EPC, EICR and plan in one visit, save up to 15%.', Icon: FileText, href: '/services/compliance' },
];

const priceSteps = [
  { title: 'Choose Your Service', desc: 'Pick an EPC, EICR, floor plan, air test or a bundle.' },
  { title: 'Enter Property Details', desc: 'Postcode, property type and bedrooms or floor area.' },
  { title: 'See Your Fixed Fee', desc: 'Your regional price is shown upfront, before you confirm.' },
];

const landlordRows = [
  ['EPC', 'Before marketing or letting', '10 years', 'Band E minimum. Council penalties up to £5,000 per property', 'Yes'],
  ['EICR', 'Every 5 years and at new tenancies', '5 years', 'Council penalties up to £30,000', 'Yes'],
  ['Gas Safety (CP12)', 'Every year', '12 months', 'Unlimited fine and possible prosecution', 'Book a Gas Safe engineer'],
  ['Smoke & CO alarms', 'Tested at start of every tenancy', 'Per tenancy', 'Penalties up to £5,000', 'Check on our visit'],
  ['Floor plan', 'Not mandatory, boosts enquiries', 'Until altered', 'None, but recommended for listings and HMO licences', 'Yes'],
];

const steps = [
  { title: 'Tell Us What You Need', desc: 'Book online or by phone in under 2 minutes and see your fixed price.' },
  { title: 'We Visit You', desc: 'An accredited assessor attends at a time that suits you. Same-day slots are often available.' },
  { title: 'Receive Your Reports', desc: 'Digital PDFs are delivered within 24 to 48 hours, with support if you need clarification.' },
];

const guarantee = [
  { title: 'Fixed Prices', desc: 'The fee you see upfront is the fee you pay, with no hidden admin charges.', Icon: PoundSterling },
  { title: 'Double-Checked Reports', desc: 'Every report is checked twice before it is issued.', Icon: FileText },
  { title: 'Free Re-lodge', desc: 'Send verifiable evidence within 14 days and we update your EPC free.', Icon: Gavel },
  { title: 'Keys Collected Free', desc: 'We collect keys from your estate or letting agent at no extra cost.', Icon: KeyRound },
];

const audiences = [
  { title: 'Homeowners', desc: 'Selling or renovating? Get your EPC and floor plan together and go to market faster.', Icon: Home, bullets: ['EPC and floor plan in one visit', 'Plain-English reports'] },
  { title: 'Private Landlords', desc: 'Keep every rental compliant with EPC, EICR and bundled certificates.', Icon: Building2, bullets: ['MEES and PRS regulation ready', 'Up to 15% off bundles'] },
  { title: 'Letting & Estate Agents', desc: 'Branded floor plans and quick certificates for your whole portfolio.', Icon: Users, bullets: ['Your logo, no extra cost', 'Portfolio-friendly booking'] },
  { title: 'Developers & Contractors', desc: 'Part L air tests and EPCs aligned with Building Control sign-off.', Icon: Wind, bullets: ['Same-visit re-tests', 'Multi-plot pricing'] },
];

const whyChooseUs = [
  { title: 'Fully Qualified', desc: 'Certified professionals you can rely on.', Icon: ShieldCheck },
  { title: 'Fast Turnaround', desc: 'Quick appointments and same-day reports where possible.', Icon: Clock },
  { title: 'Competitive Pricing', desc: 'High quality service at affordable rates.', Icon: PoundSterling },
  { title: 'Local & Reliable', desc: 'Proudly serving Manchester and surrounding areas.', Icon: MapPin },
  { title: 'Excellent Support', desc: 'Friendly, helpful and responsive team.', Icon: Headset },
  { title: 'Accurate Reports', desc: 'Detailed, compliant and easy to understand reports.', Icon: FileText },
];

const boroughs = ['Manchester', 'Salford', 'Trafford', 'Stockport', 'Tameside', 'Oldham', 'Rochdale', 'Bury', 'Bolton', 'Wigan'];
const cities = ['Greater London', 'Birmingham', 'Liverpool', 'Leeds', 'Sheffield', 'Cardiff', 'Bristol', 'Edinburgh', 'Newcastle'];

const stats = [
  { value: 250, suffix: '+', label: 'Happy Clients', Icon: Users },
  { value: 900, suffix: '+', label: 'Reports Completed', Icon: FileText },
  { value: 5, suffix: '+', label: 'Years Experience', Icon: Building2 },
  { value: 4.9, suffix: '/5', label: 'Customer Rated', Icon: Star },
];

const faqs = [
  { q: 'How quickly can I get an EPC or EICR certificate?', a: 'Same-day and next-day appointments are available across Manchester, London, Birmingham, Liverpool, Leeds, Sheffield and other major UK cities. On-site inspections take 30 to 45 minutes for an EPC or 1 to 2 hours for an EICR, and your digital PDF report is emailed within 24 to 48 hours.' },
  { q: 'Are the prices fixed?', a: 'Yes. Your price is calculated from your city, property type and bedroom count or floor area, and shown before you confirm your booking. There are no hidden admin fees.' },
  { q: 'Are your assessors and electricians properly accredited?', a: 'Yes. Energy Assessors are registered with Elmhurst Energy or Stroma, electricians are NICEIC or NAPIT registered to BS 7671 (18th Edition), floor plan surveyors measure to RICS standards, and air tightness engineers follow ATTMA TS L1 and TS L2. Everyone carries full insurance.' },
  { q: 'What certificates do I legally need to rent out a property?', a: 'To let a residential property in England you need a valid EPC rated Band E or above under MEES rules, a satisfactory EICR at least every 5 years, and an annual Gas Safety Certificate (CP12) where gas appliances are fitted. Smoke and carbon monoxide alarms must also be tested at the start of each tenancy.' },
  { q: 'Can I book an EPC, EICR and floor plan in one visit?', a: 'Yes. Combining your EPC, EICR and 2D floor plan into a single appointment reduces tenant disruption and saves up to 15% compared with booking each certificate separately.' },
  { q: 'Which UK cities and postcodes do you cover?', a: 'From our Manchester base we cover all 10 Greater Manchester boroughs as well as Greater London, Birmingham, Liverpool, Leeds, Sheffield, Cardiff, Bristol, Edinburgh, Newcastle and surrounding UK postcodes.' },
  { q: 'Can I change or cancel my booking?', a: 'Yes. Contact our team as soon as your plans change and we will rearrange your appointment around you. Please give us as much notice as you can so the assessor can be reassigned.' },
  { q: 'How do I receive my certificate?', a: 'Reports are emailed as digital PDFs within 24 to 48 hours of the visit. EPCs are also lodged on the GOV.UK EPC register, where you can search for them using your postcode.' },
];

/* ---------- Page ---------- */
export default function HomePage() {
  const [mounted, setMounted] = useState(false);
  useEffect(() => setMounted(true), []);

  return (
    <>
      <Navbar />

      <main>
        {/* ================= HERO ================= */}
        <section className="relative bg-navy pt-32 pb-0 overflow-hidden">
          <div className="absolute inset-0 z-0">
            <img src="/images/bg.jpg" alt="Manchester skyline at dusk" className="w-full h-full object-cover" />
            <div className="absolute inset-0 bg-navy/55" />
            <div className="absolute inset-0 bg-gradient-to-t from-navy via-navy/10 to-transparent" />
          </div>

          <div className="relative z-10 max-w-content mx-auto px-6 pt-8 pb-20 md:pb-28 grid lg:grid-cols-[1.15fr_0.85fr] gap-14 items-center">
            <div>
              <p className={`text-gold text-sm font-bold tracking-[0.3em] mb-5 transition-all duration-700 ${mounted ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-4'}`}>
                PROFESSIONAL. RELIABLE. CERTIFIED.
              </p>
              <h1 className={`font-sans text-4xl sm:text-5xl lg:text-[3.6rem] font-extrabold text-white leading-[1.1] mb-6 transition-all duration-700 delay-100 ${mounted ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-6'}`}>
                Accredited Property Compliance
                <br />
                <span className="text-gold">&amp; Certification Across the UK</span>
              </h1>
              <p className={`text-white/90 text-lg max-w-xl mb-8 leading-relaxed transition-all duration-700 delay-200 ${mounted ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-6'}`}>
                Book fixed-price EPCs, EICRs, RICS floor plans and Part L air testing with vetted local assessors. Based in Manchester and serving homeowners, landlords, letting agents and developers nationwide. Order online in under two minutes and receive your certificate within 24 to 48 hours.
              </p>

              <div className={`flex flex-wrap gap-4 mb-8 transition-all duration-700 delay-300 ${mounted ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-6'}`}>
                <Link href="/booking" className="inline-flex items-center gap-2 bg-gold text-navy font-bold text-sm tracking-wide px-8 py-4 rounded-md hover:bg-gold-light transition-all duration-300 shadow-lg shadow-black/20 hover:-translate-y-0.5">
                  Book an Appointment
                </Link>
                <Link href="/quote" className="inline-flex items-center gap-2 border-2 border-white/50 text-white font-bold text-sm tracking-wide px-8 py-4 rounded-md hover:border-gold hover:text-gold hover:-translate-y-0.5 transition-all duration-300">
                  Check Your Local Price
                </Link>
              </div>

            </div>

            <div className={`hidden lg:flex justify-center transition-all duration-1000 delay-300 ${mounted ? 'opacity-100 scale-100' : 'opacity-0 scale-90'}`}>
              <svg width="280" height="320" viewBox="0 0 260 300" fill="none" className="animate-float">
                <defs>
                  <linearGradient id="shieldEdge" x1="20" y1="10" x2="240" y2="290" gradientUnits="userSpaceOnUse">
                    <stop offset="0%" stopColor="#FFF3DC" />
                    <stop offset="50%" stopColor="#D69C4D" />
                    <stop offset="100%" stopColor="#B87F35" />
                  </linearGradient>
                </defs>
                <path
                  d="M130 10L240 50V150C240 220 190 270 130 290C70 270 20 220 20 150V50L130 10Z"
                  stroke="url(#shieldEdge)"
                  strokeWidth="4"
                  fill="rgba(214,156,77,0.05)"
                  className="drop-shadow-[0_0_22px_rgba(214,156,77,0.7)]"
                />
                <path
                  d="M85 150l30 32 62-66"
                  stroke="url(#shieldEdge)"
                  strokeWidth="9"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  className="drop-shadow-[0_0_16px_rgba(214,156,77,0.8)]"
                />
              </svg>
            </div>
          </div>

          {/* ---- Services strip embedded at hero bottom ---- */}
          <div className="relative z-10 max-w-content mx-auto px-6 -mt-6">
            <div
              className={`bg-navy-dark border-2 border-b-0 border-gold/60 rounded-t-2xl grid sm:grid-cols-2 lg:grid-cols-4 divide-y sm:divide-y-0 sm:divide-x divide-gold/30 transition-all duration-700 delay-500 ${
                mounted ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-6'
              }`}
            >
              {services.map(({ slug, code, title, desc, Icon }) => (
                <div key={code} className="group p-8">
                  <Icon size={38} strokeWidth={1.6} className="text-gold mb-5" />
                  <p className="text-gold text-xs font-bold tracking-widest mb-1">{code}</p>
                  <h3 className="text-white font-bold text-lg mb-3 leading-snug">{title}</h3>
                  <p className="text-white/60 text-sm leading-relaxed mb-5">{desc}</p>
                  <Link href={`/services/${slug}`} className="inline-flex items-center gap-1.5 text-gold text-xs font-bold tracking-wide group-hover:gap-3 transition-all duration-300">
                    LEARN MORE <ArrowRight size={14} />
                  </Link>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* ================= WHAT DO YOU NEED DONE ================= */}
        <section className="bg-white py-24">
          <div className="max-w-content mx-auto px-6">
            <SectionHead
              eyebrow="WHAT DO YOU NEED DONE?"
              title="Every Property Certificate in One Place"
              intro="Pick a service to see what is included, what the law says and how much it costs in your area."
            />
            <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
              {tiles.map(({ title, desc, Icon, href }) => (
                <Link key={title} href={href} className="group flex items-start gap-4 border border-navy/10 rounded-xl p-6 hover:border-gold/50 hover:shadow-lg transition-all duration-300">
                  <div className="w-12 h-12 rounded-full bg-gold/10 border border-gold/30 flex items-center justify-center shrink-0">
                    <Icon size={22} strokeWidth={1.7} className="text-gold-dark" />
                  </div>
                  <div className="flex-1">
                    <p className="text-navy font-bold mb-1">{title}</p>
                    <p className="text-navy/60 text-sm leading-relaxed">{desc}</p>
                  </div>
                  <ArrowRight size={18} className="text-gold-dark mt-1 group-hover:translate-x-1 transition-transform duration-300" />
                </Link>
              ))}
            </div>
          </div>
        </section>

        {/* ================= FIXED PRICE IN 60 SECONDS ================= */}
        <section className="bg-navy-dark py-24">
          <div className="max-w-content mx-auto px-6 grid lg:grid-cols-2 gap-16 items-center">
            <div>
              <p className="text-gold text-sm font-bold tracking-[0.25em] mb-3">TRANSPARENT PRICING</p>
              <h2 className="font-sans text-3xl sm:text-4xl font-extrabold text-white leading-tight mb-5">
                Get a Fixed Price in 60 Seconds
              </h2>
              <p className="text-white/60 leading-relaxed mb-6">
                Unlike agencies that quote vaguely and add fees later, we calculate your price from your city, property type and size, and show it before you pay. Local assessors mean no middleman mark-ups.
              </p>
              <CheckList
                dark
                items={[
                  'Price based on location, property type and bedrooms or floor area',
                  'No booking, admin or re-issue fees',
                  'Bundle EPC, EICR and floor plan to save up to 15%',
                ]}
              />
              <Link href="/quote" className="inline-flex items-center gap-2 bg-gold text-navy font-bold text-sm tracking-wide px-7 py-3.5 rounded hover:bg-gold-light transition-colors duration-200 mt-8">
                GET MY PRICE <ArrowRight size={16} />
              </Link>
            </div>
            <div className="bg-white/[0.03] border border-white/10 rounded-2xl p-8">
              <Steps steps={priceSteps} dark cols={3} />
            </div>
          </div>
        </section>

        {/* ================= LANDLORD CHECKLIST ================= */}
        <section className="bg-white py-24">
          <div className="max-w-content mx-auto px-6">
            <SectionHead
              eyebrow="LANDLORD COMPLIANCE CHECKLIST"
              title="What You Legally Need to Let a Property in England"
              intro="A quick reference for the certificates behind every tenancy, how often each is needed and the penalty for missing them."
            />
            <DataTable
              columns={['Certificate', 'When needed', 'Validity', 'Penalty / rule', 'We provide']}
              rows={landlordRows}
            />
          </div>
        </section>

        {/* ================= HOW IT WORKS ================= */}
        <section className="bg-navy-dark py-24">
          <div className="max-w-content mx-auto px-6">
            <SectionHead dark eyebrow="HOW IT WORKS" title="Booking Any Service Takes Minutes" />
            <Steps steps={steps} dark />
            <div className="text-center mt-12">
              <Link href="/how-it-works" className="inline-flex items-center gap-2 bg-gold text-navy font-bold text-sm tracking-wide px-7 py-3.5 rounded hover:bg-gold-light transition-colors duration-200">
                SEE HOW IT WORKS <ArrowRight size={16} />
              </Link>
            </div>
          </div>
        </section>

        {/* ================= GUARANTEE ================= */}
        <section className="bg-white py-24">
          <div className="max-w-content mx-auto px-6">
            <SectionHead
              eyebrow="OUR PROMISE"
              title="Book With Confidence"
              intro="Direct booking with qualified local specialists, backed by quality checks at every step."
            />
            <CardGrid items={guarantee} cols={4} />
          </div>
        </section>

        {/* ================= WHO WE HELP ================= */}
        <section className="bg-white pb-24">
          <div className="max-w-content mx-auto px-6">
            <SectionHead eyebrow="WHO WE HELP" title="Compliance for Every Property Owner" />
            <CardGrid items={audiences} cols={4} />
          </div>
        </section>

        {/* ================= ABOUT + WHY CHOOSE US ================= */}
        <section className="bg-white py-24 border-t border-navy/5">
          <div className="max-w-content mx-auto px-6 grid lg:grid-cols-[0.85fr_1.15fr] gap-16">
            <div>
              <p className="text-gold-dark text-sm font-bold tracking-[0.25em] mb-3">ABOUT US</p>
              <h2 className="font-sans text-3xl sm:text-4xl font-extrabold text-navy leading-tight mb-5">
                Why Landlords, Homeowners &amp; Agents Trust Us
              </h2>
              <p className="text-navy/70 leading-relaxed mb-4">
                Unlike national call-centre portals that pass your job to the cheapest subcontractor and add steep administration fees, you book directly with qualified local specialists.
              </p>
              <p className="text-navy/70 leading-relaxed mb-8">
                Every report is checked twice before issue, we collect keys from your estate or letting agent at no extra cost, and our regional pricing shows your exact fee upfront before you confirm.
              </p>
              <Link href="/about" className="inline-block bg-navy text-white font-bold text-sm tracking-wide px-7 py-3.5 rounded hover:bg-navy-light transition-colors duration-200">
                LEARN MORE ABOUT US
              </Link>
            </div>

            <div>
              <p className="text-gold-dark text-sm font-bold tracking-[0.25em] mb-6">WHY CHOOSE US?</p>
              <div className="grid sm:grid-cols-3 gap-x-8 gap-y-9">
                {whyChooseUs.map(({ title, desc, Icon }) => (
                  <div key={title} className="flex gap-3.5">
                    <Icon size={26} strokeWidth={1.6} className="text-gold shrink-0 mt-0.5" />
                    <div>
                      <p className="text-navy font-bold text-sm mb-1">{title}</p>
                      <p className="text-navy/60 text-xs leading-relaxed">{desc}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* ================= STATS ================= */}
        <StatsBand stats={stats} />

        {/* ================= COVERAGE ================= */}
        <section className="bg-white py-24">
          <div className="max-w-content mx-auto px-6 text-center">
            <SectionHead
              eyebrow="BROWSE BY LOCATION"
              title="Local Assessors Across the UK"
              intro="Based in Manchester, with accredited specialists covering all of Greater Manchester and major UK cities."
            />
            <p className="text-navy font-bold text-sm tracking-wide mb-4">GREATER MANCHESTER</p>
            <div className="flex flex-wrap justify-center gap-3 mb-10">
              {boroughs.map((b) => (
                <Link key={b} href="/quote" className="text-navy/70 text-xs font-semibold tracking-wide bg-gold/10 border border-gold/30 rounded-full px-4 py-2 hover:bg-gold hover:text-navy transition-colors duration-200">
                  {b}
                </Link>
              ))}
            </div>
            <p className="text-navy font-bold text-sm tracking-wide mb-4">NATIONWIDE</p>
            <div className="flex flex-wrap justify-center gap-3">
              {cities.map((c) => (
                <Link key={c} href="/quote" className="text-navy/70 text-xs font-semibold tracking-wide bg-navy/5 border border-navy/10 rounded-full px-4 py-2 hover:bg-navy hover:text-white transition-colors duration-200">
                  {c}
                </Link>
              ))}
            </div>
          </div>
        </section>

        {/* ================= BUNDLE BANNER ================= */}
        <CTABanner
          title="Landlord Compliance Bundle: Save Up to 15%"
          text="EPC, EICR and floor plan in one coordinated visit. Less disruption for tenants, one price for you."
          primary={{ href: '/quote', label: 'GET BUNDLE PRICE' }}
          secondary={{ href: '/services', label: 'VIEW ALL SERVICES' }}
        />

        {/* ================= FAQ ================= */}
        <FaqSection title="Frequently Asked Questions" faqs={faqs} />

        <ContactSection />
      </main>

      <Footer />
    </>
  );
}

/* ---------- Contact section ---------- */
const PHONE_DISPLAY = '+44 7501 809817';
const PHONE_HREF = 'tel:+447501809817';
const EMAIL = 'info@manchestercertify.co.uk';
const MAP_SRC = 'https://maps.google.com/maps?q=17%20Bromwich%20Street%2C%20Bolton%2C%20BL2%201JF&t=&z=15&ie=UTF8&iwloc=&output=embed';
const MAP_HREF = 'https://www.google.com/maps/search/?api=1&query=17+Bromwich+Street+Bolton+BL2+1JF';

const contactMethods = [
  { label: 'Call or WhatsApp', value: PHONE_DISPLAY, href: PHONE_HREF, Icon: Phone },
  { label: 'Email us', value: EMAIL, href: `mailto:${EMAIL}`, Icon: Mail },
  { label: 'Visit our office', value: '17 Bromwich Street, Bolton, BL2 1JF', href: MAP_HREF, Icon: MapPin, external: true },
];

const contactPromises = [
  'Fixed price quoted before you commit',
  'A certified assessor replies, not a call centre',
  'Same-day and next-day slots often available',
];

const serviceOptions = ['EPC Certificate', 'EICR Report', 'Floor Plan', 'Part L Air Testing', 'Compliance Bundle', 'Not sure yet'];
const propertyOptions = ['Residential, house or flat', 'Landlord / HMO', 'Commercial', 'New build'];

const fieldClass = 'w-full border border-navy/15 rounded-md px-4 py-3 text-sm text-navy bg-white focus:outline-none focus:ring-2 focus:ring-gold focus:border-gold transition-shadow';
const labelClass = 'block text-navy text-xs font-bold tracking-wide mb-2';

function ContactSection() {
  const empty = { name: '', phone: '', email: '', service: serviceOptions[0], property: propertyOptions[0], postcode: '', message: '' };
  const [form, setForm] = useState(empty);
  const [status, setStatus] = useState('idle'); // idle | sending | sent | error

  const set = (key) => (e) => setForm((f) => ({ ...f, [key]: e.target.value }));

  const onSubmit = async (e) => {
    e.preventDefault();
    setStatus('sending');
    try {
      const res = await fetch('/api/contact', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(form),
      });
      if (!res.ok) throw new Error('Request failed');
      setStatus('sent');
      setForm(empty);
    } catch {
      setStatus('error');
    }
  };

  return (
    <section id="contact" className="bg-navy py-24 scroll-mt-24">
      <div className="max-w-content mx-auto px-6">
        <div className="text-center max-w-2xl mx-auto mb-14">
          <p className="text-gold text-sm font-bold tracking-[0.3em] mb-3">CONTACT US</p>
          <h2 className="font-sans text-3xl sm:text-4xl font-extrabold text-white leading-tight mb-4">
            Get In Touch With Our Team
          </h2>
          <p className="text-white/60 leading-relaxed">
            Have a question or ready to book? Send us a message or call and one of our certified assessors will get back to you shortly.
          </p>
        </div>

        {/* contact method cards */}
        <div className="grid md:grid-cols-3 gap-5 mb-12">
          {contactMethods.map(({ label, value, href, Icon, external }) => (
            <a
              key={label}
              href={href}
              {...(external ? { target: '_blank', rel: 'noopener noreferrer' } : {})}
              className="group flex items-center gap-4 bg-white/[0.04] border border-white/10 rounded-xl p-5 hover:border-gold/60 hover:bg-white/[0.07] transition-all duration-300"
            >
              <span className="w-12 h-12 rounded-full bg-gold/10 border border-gold/30 flex items-center justify-center shrink-0">
                <Icon size={22} strokeWidth={1.8} className="text-gold" />
              </span>
              <span className="min-w-0">
                <span className="block text-white/45 text-xs tracking-wide mb-0.5">{label}</span>
                <span className="block text-white font-semibold text-sm break-words group-hover:text-gold transition-colors duration-200">{value}</span>
              </span>
            </a>
          ))}
        </div>

        <div className="grid lg:grid-cols-[0.9fr_1.1fr] gap-10 items-stretch">
          {/* left: promises + map */}
          <div className="flex flex-col gap-6">
            <div className="bg-white/[0.04] border border-white/10 rounded-2xl p-7">
              <h3 className="text-white font-bold text-lg mb-4">What happens next</h3>
              <ul className="space-y-3">
                {contactPromises.map((p) => (
                  <li key={p} className="flex items-start gap-3">
                    <CheckCircle2 size={20} className="text-gold shrink-0 mt-0.5" />
                    <span className="text-white/70 text-sm leading-relaxed">{p}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="rounded-2xl overflow-hidden border border-white/10 flex-1 min-h-[280px] relative">
              <iframe
                title="Manchester Certify office location, 17 Bromwich Street, Bolton"
                src={MAP_SRC}
                className="absolute inset-0 w-full h-full border-0"
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
              />
            </div>
          </div>

          {/* right: form */}
          <div className="bg-white rounded-2xl p-8 sm:p-10 shadow-2xl">
            <h3 className="font-sans text-2xl font-extrabold text-navy mb-1">Send us a message</h3>
            <p className="text-navy/55 text-sm mb-7">Fields marked * are required.</p>

            {status === 'sent' ? (
              <div className="text-center py-10">
                <div className="w-16 h-16 rounded-full bg-gold/15 border border-gold/40 flex items-center justify-center mx-auto mb-5">
                  <CheckCircle2 size={32} className="text-gold-dark" />
                </div>
                <h4 className="text-navy font-bold text-xl mb-2">Message sent</h4>
                <p className="text-navy/60 text-sm leading-relaxed mb-6">
                  Thank you. One of our assessors will get back to you shortly.
                </p>
                <button type="button" onClick={() => setStatus('idle')} className="text-navy font-bold text-sm underline underline-offset-4 hover:text-gold-dark transition-colors">
                  Send another message
                </button>
              </div>
            ) : (
              <form onSubmit={onSubmit} className="space-y-5">
                <div className="grid sm:grid-cols-2 gap-5">
                  <div>
                    <label htmlFor="c-name" className={labelClass}>FULL NAME *</label>
                    <input id="c-name" required type="text" autoComplete="name" value={form.name} onChange={set('name')} className={fieldClass} placeholder="John Smith" />
                  </div>
                  <div>
                    <label htmlFor="c-phone" className={labelClass}>PHONE *</label>
                    <input id="c-phone" required type="tel" autoComplete="tel" value={form.phone} onChange={set('phone')} className={fieldClass} placeholder="07000 000000" />
                  </div>
                </div>

                <div>
                  <label htmlFor="c-email" className={labelClass}>EMAIL *</label>
                  <input id="c-email" required type="email" autoComplete="email" value={form.email} onChange={set('email')} className={fieldClass} placeholder="you@example.com" />
                </div>

                <div className="grid sm:grid-cols-2 gap-5">
                  <div>
                    <label htmlFor="c-service" className={labelClass}>SERVICE NEEDED</label>
                    <select id="c-service" value={form.service} onChange={set('service')} className={fieldClass}>
                      {serviceOptions.map((o) => <option key={o}>{o}</option>)}
                    </select>
                  </div>
                  <div>
                    <label htmlFor="c-property" className={labelClass}>PROPERTY TYPE</label>
                    <select id="c-property" value={form.property} onChange={set('property')} className={fieldClass}>
                      {propertyOptions.map((o) => <option key={o}>{o}</option>)}
                    </select>
                  </div>
                </div>

                <div>
                  <label htmlFor="c-postcode" className={labelClass}>PROPERTY POSTCODE</label>
                  <input id="c-postcode" type="text" autoComplete="postal-code" value={form.postcode} onChange={set('postcode')} className={fieldClass} placeholder="M1 1AA" />
                </div>

                <div>
                  <label htmlFor="c-message" className={labelClass}>MESSAGE</label>
                  <textarea id="c-message" rows={4} value={form.message} onChange={set('message')} className={`${fieldClass} resize-none`} placeholder="Tell us about your property and when you need the certificate..." />
                </div>

                {status === 'error' && (
                  <div role="alert" className="border border-red-300 bg-red-50 rounded-md px-4 py-3 text-sm text-red-700">
                    Sorry, we could not send your message. Please call{' '}
                    <a href={PHONE_HREF} className="font-bold underline">{PHONE_DISPLAY}</a> or email{' '}
                    <a href={`mailto:${EMAIL}`} className="font-bold underline">{EMAIL}</a>.
                  </div>
                )}

                <button
                  type="submit"
                  disabled={status === 'sending'}
                  className="w-full inline-flex items-center justify-center gap-2 bg-gold text-navy font-bold text-sm tracking-wide py-4 rounded-md hover:bg-navy hover:text-white transition-colors duration-300 disabled:opacity-60 disabled:cursor-not-allowed"
                >
                  {status === 'sending' ? (<><Loader2 size={16} className="animate-spin" /> SENDING...</>) : (<>SEND MESSAGE <Send size={16} /></>)}
                </button>
                <p className="text-navy/45 text-xs text-center">We only use your details to reply to your enquiry.</p>
              </form>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
