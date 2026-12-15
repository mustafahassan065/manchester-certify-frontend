'use client';

import Link from 'next/link';
import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';
import {
  PageHero, SectionHead, CardGrid, CheckList, Steps, DataTable,
  StatsBand, FaqSection, CTABanner,
} from '@/components/PageParts';
import {
  Home, Zap, LayoutGrid, Wind, ArrowRight, Users, FileText, Building2, Star,
  ShieldCheck, PoundSterling, Clock, Headset, KeyRound, Gavel,
} from 'lucide-react';

/* ---------- Data ---------- */
const services = [
  {
    slug: 'epc', code: 'EPC', title: 'Energy Performance Certificates', Icon: Home,
    desc: 'Mandatory before marketing any home or commercial unit for sale or rent. Rentals must currently meet MEES Band E or above. Domestic RdSAP and non-domestic SBEM surveys by Elmhurst and Stroma accredited assessors.',
    facts: ['Validity: 10 years on the GOV.UK register', 'Delivery: 24 to 48 hours', 'Needed for: sales, lettings, new builds'],
  },
  {
    slug: 'eicr', code: 'EICR', title: 'EICR Electrical Reports', Icon: Zap,
    desc: 'Mandatory every 5 years for private rentals and HMOs under the 2020 PRS regulations, and recommended every 10 years for owner-occupied homes. Full circuit testing to BS 7671 (18th Edition) by NICEIC and NAPIT registered electricians.',
    facts: ['Validity: 5 years (rental) / 10 years (home)', 'Delivery: 24 to 48 hours', 'Needed for: landlords, HMOs, commercial'],
  },
  {
    slug: 'floor-plans', code: 'FLOOR PLANS', title: 'RICS Floor Plans', Icon: LayoutGrid,
    desc: 'Laser-measured 2D marketing plans, 3D furnished renders, council HMO licensing plans and HM Land Registry lease plans drawn to RICS Property Measurement (IPMS / GIA) standards.',
    facts: ['Validity: permanent (until altered)', 'Delivery: 24 to 48 hours', 'Needed for: listings, HMO licences, leases'],
  },
  {
    slug: 'compliance', code: 'AIR TESTING', title: 'Part L Air Testing & Bundles', Icon: Wind,
    desc: 'Calibrated blower door testing at 50 Pascals for Building Regulations Approved Document L sign-off on new builds, plus multi-service landlord bundles that save up to 15%.',
    facts: ['Validity: Building Control completion', 'Delivery: within 24 hours', 'Needed for: new builds, extensions'],
  },
];

const compare = [
  ['Selling a home', 'EPC', 'Floor plan (strongly recommended)', 'Before marketing starts'],
  ['Letting a flat or house', 'EPC (Band E or above), EICR', 'Floor plan, gas safety (CP12)', 'Before advertising and before tenancy starts'],
  ['Running an HMO', 'EICR, EPC, HMO floor plan', 'Fire risk checks, gas safety', 'Before licence application'],
  ['New build handover', 'Part L air test, EPC', 'Floor plan for sales', 'Before Building Control sign-off'],
  ['Commercial lease', 'Non-domestic EPC (SBEM), EICR', 'NIA / GIA floor plan, lease plan', 'Before marketing and lease signing'],
  ['Renovation or extension', 'EPC (after works), air test where required', 'As-built floor plan, EICR', 'On completion'],
];

const bundles = [
  { title: 'Landlord Compliance Bundle', desc: 'EPC, EICR and 2D floor plan for existing rental homes in a single coordinated visit.', Icon: Home, bullets: ['Up to 15% off individual rates', 'One appointment, less tenant disruption'] },
  { title: 'Sale Pack', desc: 'EPC plus a laser-measured floor plan so your listing goes live with everything agents and buyers expect.', Icon: LayoutGrid, bullets: ['Floor area matches your EPC', 'Ready before photography day'] },
  { title: 'HMO Pack', desc: 'EICR, EPC and council-ready HMO floor plan for licence applications and renewals.', Icon: Building2, bullets: ['Room sizes and fire doors plotted', 'Meets council licensing evidence'] },
  { title: 'New Build Pack', desc: 'Part L air test and EPC for the same plots so handover is not held up.', Icon: Wind, bullets: ['Same-visit re-test if needed', 'Supports SAP and SBEM sign-off'] },
];

const steps = [
  { title: 'Tell Us What You Need', desc: 'Pick your service or bundle and enter your property details and postcode.' },
  { title: 'See Your Fixed Price', desc: 'Your regional fixed fee is shown upfront. Nothing hidden, nothing added later.' },
  { title: 'Book Your Slot', desc: 'Choose a time that suits you. Same-day and next-day slots are often available.' },
  { title: 'Receive Your Reports', desc: 'Digital PDFs are delivered within 24 to 48 hours, with support if you have questions.' },
];

const guarantee = [
  { title: 'Fixed Transparent Pricing', desc: 'The price you see is the price you pay, with no admin or booking fees.', Icon: PoundSterling },
  { title: 'Fully Accredited Assessors', desc: 'Elmhurst, Stroma, NICEIC, NAPIT, RICS and ATTMA registered specialists with full insurance.', Icon: ShieldCheck },
  { title: 'Double-Checked Reports', desc: 'Every report passes a second internal check before it is issued.', Icon: FileText },
  { title: 'Free Re-lodge', desc: 'Supply verifiable evidence within 14 days of issue and we update your certificate free of charge.', Icon: Gavel },
  { title: 'Keys Collected Free', desc: 'We collect keys from your estate or letting agent at no extra cost.', Icon: KeyRound },
  { title: 'A Real Person to Call', desc: 'Friendly, responsive support before, during and after your appointment.', Icon: Headset },
];

const who = [
  { title: 'Homeowners', desc: 'Selling, remortgaging or renovating? We handle EPCs and floor plans without the call-centre runaround.', Icon: Home },
  { title: 'Private Landlords', desc: 'Keep every rental legal with EPC, EICR and bundled compliance.', Icon: Building2 },
  { title: 'Letting & Estate Agents', desc: 'Branded floor plans and fast certificates across your whole portfolio.', Icon: Users },
  { title: 'Developers & Contractors', desc: 'Part L air tests and EPCs coordinated with your build programme.', Icon: Wind },
];

const stats = [
  { value: 250, suffix: '+', label: 'Happy Clients', Icon: Users },
  { value: 900, suffix: '+', label: 'Reports Completed', Icon: FileText },
  { value: 5, suffix: '+', label: 'Years Experience', Icon: Building2 },
  { value: 4.9, suffix: '/5', label: 'Customer Rated', Icon: Star },
];

const faqs = [
  { q: 'Which compliance certificates do I need when selling a house?', a: 'You legally need a valid EPC before marketing your home for sale. Most estate agents also recommend a 2D RICS floor plan, which can increase buyer enquiries. If you have recently had work done, solicitors may also ask for electrical or building certificates.' },
  { q: 'Which certificates are legally required for UK landlords?', a: 'Landlords in England must hold an EPC rated Band E or above, a satisfactory EICR at least every 5 years, and an annual Gas Safety Certificate (CP12) if gas is connected. Smoke and carbon monoxide alarms must also be tested at the start of each tenancy.' },
  { q: 'Can I bundle multiple certificates into a single visit?', a: 'Yes. Combining an EPC, EICR and floor plan reduces tenant disruption and saves up to 15% compared with booking separately.' },
  { q: 'Do you inspect commercial and mixed-use buildings?', a: 'Yes. We provide non-domestic SBEM EPCs, 3-phase commercial EICRs, commercial NIA/GIA floor plans, and Part L2A air testing nationwide.' },
  { q: 'How are your regional prices calculated?', a: 'Prices are set by city, property type, and bedroom count or floor area (m2), so you always see your exact fixed fee before you book.' },
  { q: 'How quickly can I get my certificates?', a: 'Same-day and next-day appointments are available in many areas. Reports are emailed as digital PDFs within 24 to 48 hours of the visit, and EPCs are lodged on the GOV.UK register.' },
  { q: 'Which areas do you cover?', a: 'We are based in Manchester and cover all 10 Greater Manchester boroughs, plus Greater London, Birmingham, Liverpool, Leeds, Sheffield, Cardiff, Bristol, Edinburgh and Newcastle.' },
  { q: 'Are your assessors genuinely accredited?', a: 'Yes. Every specialist holds active accreditation with Elmhurst, Stroma, NICEIC, NAPIT, RICS or ATTMA, and their registration number is printed on every certificate we issue.' },
];

/* ---------- Page ---------- */
export default function ServicesPage() {
  return (
    <>
      <Navbar />
      <main>
        <PageHero
          center
          eyebrow="OUR SERVICES"
          title="Complete Property Compliance & Certification"
          highlight="Services Across the UK"
          intro="Whether you are putting a family home on the market, preparing a buy-to-let or HMO for new tenants, managing a commercial lease, or signing off a new-build plot with Building Control, Manchester Certify delivers all four core statutory services under one roof."
          image="https://images.unsplash.com/photo-1657700819262-18792be64208?fm=jpg&q=80&w=2600&auto=format&fit=crop"
          primary={{ href: '/booking', label: 'BOOK AN APPOINTMENT' }}
          secondary={{ href: '/quote', label: 'GET A FIXED PRICE' }}
          pills={['EPC', 'EICR', 'Floor Plans', 'Part L Air Testing', 'Landlord Bundles', 'HMO Plans', 'Commercial SBEM']}
        />

        {/* SERVICES GRID */}
        <section className="bg-white py-24">
          <div className="max-w-content mx-auto px-6">
            <SectionHead
              eyebrow="WHAT DO YOU NEED DONE?"
              title="Choose Your Service"
              intro="Four core services, each delivered by specialists accredited for that discipline."
            />
            <div className="grid sm:grid-cols-2 gap-8">
              {services.map(({ slug, code, title, desc, facts, Icon }) => (
                <div key={slug} className="border border-navy/10 rounded-2xl p-8 hover:border-gold/50 hover:shadow-xl transition-all duration-300 group">
                  <div className="w-16 h-16 rounded-full border-2 border-gold flex items-center justify-center mb-6 group-hover:bg-gold/10 transition-colors duration-300">
                    <Icon size={30} strokeWidth={1.6} className="text-gold-dark" />
                  </div>
                  <p className="text-gold-dark text-xs font-bold tracking-widest mb-2">{code}</p>
                  <h3 className="text-navy font-bold text-xl mb-3">{title}</h3>
                  <p className="text-navy/60 text-sm leading-relaxed mb-5">{desc}</p>
                  <ul className="space-y-2 mb-6">
                    {facts.map((f) => (
                      <li key={f} className="text-navy/70 text-sm flex items-start gap-2">
                        <span className="w-1.5 h-1.5 rounded-full bg-gold mt-2 shrink-0" />
                        {f}
                      </li>
                    ))}
                  </ul>
                  <Link href={`/services/${slug}`} className="inline-flex items-center gap-1.5 text-navy font-bold text-sm hover:gap-3 transition-all duration-300">
                    LEARN MORE <ArrowRight size={16} />
                  </Link>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* WHICH DO I NEED */}
        <section className="bg-navy-dark py-24">
          <div className="max-w-content mx-auto px-6">
            <SectionHead
              dark
              eyebrow="NOT SURE WHAT YOU NEED?"
              title="Which Certificates Do I Need?"
              intro="Find your situation below to see what is legally required and what is worth adding."
            />
            <DataTable
              dark
              columns={['Your situation', 'Legally required', 'Recommended', 'When']}
              rows={compare}
            />
          </div>
        </section>

        {/* BUNDLES */}
        <section className="bg-white py-24">
          <div className="max-w-content mx-auto px-6">
            <SectionHead
              eyebrow="BUNDLES & SAVINGS"
              title="Book Together and Save Up to 15%"
              intro="One appointment, one team, one set of reports. Ideal for landlords, agents and developers."
            />
            <CardGrid items={bundles} cols={4} />
            <div className="text-center mt-12">
              <Link href="/quote" className="inline-flex items-center gap-2 bg-navy text-white font-bold text-sm tracking-wide px-8 py-4 rounded hover:bg-navy-light transition-colors duration-200">
                GET A BUNDLE PRICE <ArrowRight size={16} />
              </Link>
            </div>
          </div>
        </section>

        {/* HOW IT WORKS */}
        <section className="bg-navy-dark py-24">
          <div className="max-w-content mx-auto px-6">
            <SectionHead
              dark
              eyebrow="SIMPLE PROCESS"
              title="Booking Any Service Takes Minutes"
            />
            <Steps steps={steps} dark cols={4} />
            <div className="text-center mt-12">
              <Link href="/how-it-works" className="inline-flex items-center gap-2 bg-gold text-navy font-bold text-sm tracking-wide px-7 py-3.5 rounded hover:bg-gold-light transition-colors duration-200">
                SEE HOW IT WORKS <ArrowRight size={16} />
              </Link>
            </div>
          </div>
        </section>

        {/* WHY CHOOSE US */}
        <section className="bg-white py-24">
          <div className="max-w-content mx-auto px-6 grid lg:grid-cols-2 gap-16 items-center">
            <div>
              <p className="text-gold-dark text-sm font-bold tracking-[0.25em] mb-3">OUR GUARANTEE</p>
              <h2 className="font-sans text-3xl sm:text-4xl font-extrabold text-navy leading-tight mb-6">
                Compliance Done Properly, Every Time
              </h2>
              <CheckList
                items={[
                  'Fixed, transparent pricing on every service, no hidden fees',
                  'Fully accredited, insured assessors for every job',
                  'Fast turnaround, with same-day slots often available',
                  'A single team you can call for any compliance need',
                ]}
              />
              <Link href="/about" className="inline-flex items-center gap-2 bg-navy text-white font-bold text-sm tracking-wide px-7 py-3.5 rounded hover:bg-navy-light transition-colors duration-200 mt-8">
                MORE ABOUT US <ArrowRight size={16} />
              </Link>
            </div>
            <div className="rounded-2xl overflow-hidden shadow-2xl">
              <img
                src="https://images.unsplash.com/photo-1621905251189-08b45d6a269e?fm=jpg&q=80&w=1200&auto=format&fit=crop"
                alt="Certified assessor at work"
                className="w-full h-[420px] object-cover"
              />
            </div>
          </div>
        </section>

        <section className="bg-white pb-24">
          <div className="max-w-content mx-auto px-6">
            <CardGrid items={guarantee} cols="3x" />
          </div>
        </section>

        {/* WHO WE HELP */}
        <section className="bg-navy-dark py-24">
          <div className="max-w-content mx-auto px-6">
            <SectionHead dark eyebrow="WHO WE HELP" title="Built for Everyone Who Owns or Manages Property" />
            <CardGrid items={who} cols={4} dark />
          </div>
        </section>

        <StatsBand stats={stats} dark={false} />
        <FaqSection title="Service Selection Questions Answered" faqs={faqs} />
        <CTABanner
          title="Not Sure Which Service You Need?"
          text="Get in touch and we will point you toward exactly the right certificate for your situation."
          primary={{ href: '/contact', label: 'CONTACT US' }}
          secondary={{ href: '/booking', label: 'BOOK AN APPOINTMENT' }}
        />
      </main>
      <Footer />
    </>
  );
}
