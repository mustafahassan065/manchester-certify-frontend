'use client';

import Link from 'next/link';
import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';
import {
  PageHero, SectionHead, CardGrid, CheckList, Steps, DataTable, QuotePanel,
  StatsBand, FaqSection, CTABanner,
} from '@/components/PageParts';
import {
  ArrowRight, Wind, Gauge, Thermometer, Flame, ShieldCheck, Home, Building2,
  Clock, FileCheck, Users, PoundSterling, Zap, LayoutGrid, Gavel, Search,
} from 'lucide-react';

/* ---------- Data ---------- */
const process = [
  { title: 'Fan Installation', desc: 'A calibrated fan is temporarily fitted, usually in an external doorway, ready to begin the test.', Icon: Wind },
  { title: 'Sealing Openings', desc: 'Intentional openings such as extract fans, flues and trickle vents are temporarily sealed before the fan is switched on.', Icon: ShieldCheck },
  { title: 'Pressure Measurement', desc: 'The building is pressurised and depressurised up to 50 Pascals, recording airflow at each step.', Icon: Gauge },
  { title: 'Leakage Calculation', desc: 'Airflow at 50 Pa is divided by the building envelope area to give the leakage rate in m3/h.m2.', Icon: FileCheck },
];

const whoNeeds = [
  { title: 'New Build Homes', desc: 'Required for new dwellings to demonstrate Building Regulations Part L compliance before Building Control sign-off.', Icon: Home },
  { title: 'Commercial Buildings', desc: 'New offices, retail and industrial units tested to Part L2A, and larger extensions to existing commercial properties.', Icon: Building2 },
  { title: 'Extensions & Conversions', desc: 'Not always legally required, but often tested to confirm the thermal envelope and avoid costly defects.', Icon: ShieldCheck },
  { title: 'Developers & Contractors', desc: 'Multi-plot sites coordinate testing at the right stage so completion and handover are not delayed.', Icon: Users },
];

const standards = [
  ['New dwellings (England)', 'Approved Document L1A / L (2021)', '8.0 m3/h.m2 at 50Pa worst-case limit, or the tighter Design Air Permeability from your SAP calculation (typically 3.0 to 5.0)'],
  ['New non-domestic buildings', 'Approved Document L2A / L (2021)', '8.0 m3/h.m2 at 50Pa limit, or the design target in your SBEM calculation'],
  ['Test method', 'ATTMA TS L1 (dwellings) / TS L2 (non-dwellings)', 'Calibrated fan, 50Pa pressure difference, pressurisation and depressurisation readings'],
  ['Wales & Scotland', 'Separate building regulations', 'Different limits apply, please tell us the site location when booking'],
];

const preparation = [
  'External windows and doors are fitted, glazed and closing properly',
  'Skirting boards, sockets and service penetrations are sealed',
  'All waste traps (sinks, baths, showers, toilets) are filled with water',
  'Fireplaces, flues and chimneys are sealed or capped for the test',
  'Dwelling is at final-fix stage, with no major works creating new gaps',
  'Drawings and SAP or SBEM design target are supplied to the engineer',
];

const causes = [
  'Insufficient sealing around windows and doors',
  'Gaps and spaces behind fitted kitchen units and bath panels',
  'Cracks and gaps around electrical sockets and back boxes',
  'Poorly sealed junctions at the wall-floor connection',
  'Unsealed spaces around pipework and service penetrations',
  'Loft hatches, recessed downlights and boxed-in soil pipes',
];

const diagnostics = [
  { title: 'Smoke Testing', desc: 'We fill the building with smoke and pressurise the space, giving a visible indication of problem areas as smoke escapes through openings. Smoke pencils are used for more targeted checks.', Icon: Flame },
  { title: 'Depressurisation', desc: 'The whole building is held at negative pressure, so draughts reveal exactly where air is entering through gaps and cracks.', Icon: Wind },
  { title: 'Thermography', desc: 'Infrared cameras detect the hottest and coldest spots in the building, pinpointing insulation and air leakage issues that are not visible to the eye.', Icon: Thermometer },
];

const results = [
  { title: 'Pass', desc: 'The measured leakage is at or below your design target. A test certificate is issued within 24 hours for Building Control and your SAP assessor.', Icon: FileCheck },
  { title: 'Marginal Pass', desc: 'The building meets the 8.0 worst-case limit but not the design target. Your SAP may need updating, and we can help with remedial sealing.', Icon: Gauge },
  { title: 'Fail', desc: 'Leakage is above the limit. We pinpoint leaks on the spot with smoke and thermal imaging so your site team can seal them and we can re-test the same visit.', Icon: Flame },
];

const priceFactors = [
  { title: 'Number of Plots', desc: 'Multi-plot sites and repeat visits are priced to reduce cost per dwelling.', Icon: Home },
  { title: 'Dwelling Size', desc: 'Larger homes and apartment blocks need more fan equipment and time.', Icon: Building2 },
  { title: 'Commercial Volume', desc: 'Non-domestic buildings are priced by floor area and envelope complexity.', Icon: Gauge },
  { title: 'Location & Timing', desc: 'Travel distance and how soon you need the test affect the quote.', Icon: Search },
];

const bundles = [
  { title: 'Landlord Compliance Bundle', desc: 'For existing rental homes: a 10-year Domestic EPC, a 5-year NICEIC EICR and a 2D RICS floor plan, coordinated in one visit.', bullets: ['Up to 15% off individual rates', 'One appointment, less tenant disruption', 'Regional pricing shown upfront'], Icon: Home, href: '/quote', cta: 'GET BUNDLE PRICE' },
  { title: 'New Build Handover Pack', desc: 'Air test plus the EPC for the same plots, so Building Control and the buyer receive everything together.', bullets: ['Air test and EPC booked together', 'Reports delivered within 24 hours', 'Supports SAP and SBEM sign-off'], Icon: Building2, href: '/quote', cta: 'GET HANDOVER PRICE' },
  { title: 'HMO Starter Pack', desc: 'EICR, council HMO floor plan and EPC for properties applying for or renewing an HMO licence.', bullets: ['Meets council licence requirements', 'Fire and room-size details plotted', 'One coordinated visit'], Icon: LayoutGrid, href: '/quote', cta: 'GET HMO PRICE' },
];

const stats = [
  { value: 50, suffix: ' Pa', label: 'Test Pressure', Icon: Gauge },
  { value: 2, suffix: ' hrs', label: 'Typical Test Time', Icon: Clock },
  { value: 8, suffix: ' max', label: 'm3/h.m2 England Limit', Icon: ShieldCheck },
  { value: 24, suffix: 'hrs', label: 'Report Turnaround', Icon: FileCheck },
];

const faqs = [
  { q: 'What is Part L air tightness testing?', a: 'It is a blower door test that measures how much air leaks through a building\'s external fabric at a pressure difference of 50 Pascals. The result, in m3/(h.m2), shows whether the building meets Approved Document L and the design target in your SAP or SBEM calculation.' },
  { q: 'Do all new-build houses require a Part L air pressure test?', a: 'New dwellings must demonstrate air tightness before Building Control completion sign-off, and in practice most new-build homes are now tested individually. Your Building Control body will confirm the sampling rules for your site.' },
  { q: 'What is the maximum air leakage allowed?', a: 'In England the worst-case limit for new buildings is 8.0 m3/(h.m2) at 50Pa, but most designs target a much tighter figure, typically 3.0 to 5.0. Your SAP or SBEM calculation sets the Design Air Permeability your building must achieve.' },
  { q: 'What drawings do you need before testing?', a: 'We need scaled architectural floor plans, elevations and cross-sections, together with your design-stage SAP or SBEM Design Air Permeability target, so we can calculate the envelope area correctly.' },
  { q: 'When should the blower door test be booked?', a: 'Book at final fix, once external windows and doors are fitted, skirting boards and service penetrations are sealed, sockets are installed and all waste traps are filled with water.' },
  { q: 'How long does the test take?', a: 'Most houses and flats take 1 to 2 hours on site. Larger commercial buildings need more equipment and time. Your report is emailed within 24 hours.' },
  { q: 'What happens if a plot fails the initial air test?', a: 'Our engineer uses smoke pencils and thermal imaging to pinpoint draughts so your site team can seal them immediately, and we can carry out a same-visit re-test.' },
  { q: 'Who carries out the testing?', a: 'Our ATTMA-registered engineers use calibrated equipment and follow ATTMA TS L1 for dwellings and TS L2 for non-dwellings.' },
  { q: 'What is included in the Landlord Compliance Bundle for existing homes?', a: 'It combines a 10-year Domestic EPC, a 5-year NICEIC EICR and a 2D RICS floor plan into a single coordinated visit at up to 15% off individual rates.' },
];

/* ---------- Page ---------- */
export default function AirTestingPage() {
  return (
    <>
      <Navbar />
      <main>
        <PageHero
          eyebrow="PART L COMPLIANCE"
          title="Part L Air Leakage Testing of Buildings"
          highlight="& Landlord Compliance Bundles"
          intro="Air tightness (blower door) testing measures uncontrolled air leakage through a building's fabric at 50 Pascals to show compliance with Building Regulations Approved Document L. Our ATTMA engineers also offer smoke, depressurisation and thermal diagnostics, and existing landlords can book discounted EPC, EICR and floor plan bundles."
          image="https://images.unsplash.com/photo-1657700819262-18792be64208?fm=jpg&q=80&w=2600&auto=format&fit=crop"
          imageAlt="Manchester skyline"
          primary={{ href: '/booking', label: 'BOOK AN APPOINTMENT' }}
          secondary={{ href: '/quote', label: 'GET A QUOTE' }}
          Icon={Wind}
          features={[
            { label: '24 Hour Delivery', desc: 'Report emailed within 24 hours', Icon: Clock },
            { label: 'Nationwide Coverage', desc: 'Call, text or order online', Icon: Building2 },
            { label: 'Trusted by Solicitors', desc: 'Relied on across the industry', Icon: ShieldCheck },
          ]}
        />

        {/* INSTANT PRICE */}
        <section className="bg-white pt-16 pb-8 px-6">
          <QuotePanel
            service="air-testing"
            title="Get Your Air Test Price in 60 Seconds"
            intro="Tell us about the build and when you need testing. Multi-plot sites receive a discounted rate per dwelling."
            fields={[
              { name: 'type', label: 'BUILDING TYPE', options: ['New build house', 'New build flat', 'Apartment block', 'Commercial (non-domestic)', 'Extension'] },
              { name: 'plots', label: 'NUMBER OF PLOTS', options: ['1', '2 to 5', '6 to 20', '21 to 50', '50+'] },
              { name: 'timing', label: 'WHEN NEEDED', options: ['This week', 'Within 2 weeks', 'Within a month', 'Planning ahead'] },
              { name: 'postcode', label: 'SITE POSTCODE', placeholder: 'M1 1AA' },
            ]}
          />
        </section>

        {/* WHO NEEDS IT */}
        <section className="bg-white py-24">
          <div className="max-w-content mx-auto px-6">
            <SectionHead
              eyebrow="WHY DO I NEED IT"
              title="Who Needs This Test"
              intro="Air tightness is a Building Regulations requirement for new buildings and often a smart check for extensions."
            />
            <CardGrid items={whoNeeds} cols={4} />
          </div>
        </section>

        {/* PROCESS */}
        <section className="bg-navy-dark py-24">
          <div className="max-w-content mx-auto px-6">
            <SectionHead
              dark
              eyebrow="HOW IT'S DONE"
              title="The Testing Process"
              intro="A typical dwelling test takes 1 to 2 hours, and the engineer talks you through each reading."
            />
            <CardGrid items={process} cols={4} dark />
          </div>
        </section>

        {/* STANDARDS TABLE */}
        <section className="bg-white py-24">
          <div className="max-w-content mx-auto px-6">
            <SectionHead
              eyebrow="THE STANDARDS"
              title="Air Permeability Limits & Test Methods"
              intro="The requirement depends on the building type and the nation where it is built."
            />
            <DataTable columns={['Building type', 'Standard', 'What you need to achieve']} rows={standards} />
          </div>
        </section>

        {/* PREPARATION */}
        <section className="bg-white py-24 border-t border-navy/5">
          <div className="max-w-content mx-auto px-6 grid lg:grid-cols-2 gap-16 items-center">
            <div>
              <p className="text-gold-dark text-sm font-bold tracking-[0.25em] mb-3">BEFORE WE ARRIVE</p>
              <h2 className="font-sans text-3xl sm:text-4xl font-extrabold text-navy leading-tight mb-5">
                When to Book and How to Prepare
              </h2>
              <p className="text-navy/65 leading-relaxed mb-6">
                Testing is carried out at final fix. A building that is not ready can fail for avoidable reasons and need a re-test, so please check the list below.
              </p>
              <CheckList items={preparation} />
            </div>
            <div className="bg-navy-dark rounded-2xl p-10">
              <Wind size={32} className="text-gold mb-4" />
              <h3 className="text-white font-bold text-2xl mb-3">What We Need From You</h3>
              <p className="text-white/60 mb-6 leading-relaxed">
                We require scaled architectural floor plans, elevations and cross-sections, together with your design-stage SAP or SBEM Design Air Permeability target.
              </p>
              <Link href="/quote" className="inline-flex items-center gap-2 bg-gold text-navy font-bold text-sm tracking-wide px-6 py-3.5 rounded hover:bg-gold-light transition-colors duration-200">
                GET A QUOTE <ArrowRight size={16} />
              </Link>
            </div>
          </div>
        </section>

        {/* RESULTS */}
        <section className="bg-navy-dark py-24">
          <div className="max-w-content mx-auto px-6">
            <SectionHead dark eyebrow="YOUR RESULT" title="Understanding Your Test Result" />
            <CardGrid items={results} cols={3} dark />
          </div>
        </section>

        {/* FAILED TEST */}
        <section className="bg-white py-24">
          <div className="max-w-content mx-auto px-6 grid lg:grid-cols-2 gap-16 items-center">
            <div className="rounded-2xl overflow-hidden shadow-2xl order-2 lg:order-1">
              <img
                src="https://images.unsplash.com/photo-1608303588026-884930af2559?fm=jpg&q=80&w=1200&auto=format&fit=crop"
                alt="Reviewing building compliance documents"
                className="w-full h-[420px] object-cover"
              />
            </div>
            <div className="order-1 lg:order-2">
              <p className="text-gold-dark text-sm font-bold tracking-[0.25em] mb-3">ADDRESSING FAILURE</p>
              <h2 className="font-sans text-3xl sm:text-4xl font-extrabold text-navy leading-tight mb-6">
                Common Causes of a Failed Test
              </h2>
              <CheckList items={causes} />
              <Link href="/quote" className="inline-flex items-center gap-2 bg-navy text-white font-bold text-sm tracking-wide px-7 py-3.5 rounded hover:bg-navy-light transition-colors duration-200 mt-8">
                GET A QUOTE <ArrowRight size={16} />
              </Link>
            </div>
          </div>
        </section>

        {/* DIAGNOSTICS */}
        <section className="bg-navy-dark py-24">
          <div className="max-w-content mx-auto px-6">
            <SectionHead dark eyebrow="FURTHER DIAGNOSTICS" title="Pinpointing Problem Areas" />
            <CardGrid items={diagnostics} cols={3} dark />
          </div>
        </section>

        {/* COST */}
        <section className="bg-white py-24">
          <div className="max-w-content mx-auto px-6">
            <SectionHead
              eyebrow="AIR TEST COST"
              title="How Much Does an Air Test Cost?"
              intro="Pricing depends on the factors below. Share your site details for a clear fixed quote."
            />
            <CardGrid items={priceFactors} cols={4} />
          </div>
        </section>

        {/* BUNDLES */}
        <section className="bg-white py-24 border-t border-navy/5">
          <div className="max-w-content mx-auto px-6">
            <SectionHead
              eyebrow="COMPLIANCE BUNDLES"
              title="Book Several Certificates in One Visit"
              intro="Combine services to reduce disruption and save up to 15% compared with booking each certificate separately."
            />
            <CardGrid items={bundles} cols={3} />
          </div>
        </section>

        <StatsBand stats={stats} />
        <FaqSection title="Frequently Asked Questions About Air Testing" faqs={faqs} />
        <CTABanner
          title="Book Your Air Pressure Test Today"
          text="Nationwide coverage, fast turnaround, and reports trusted by solicitors and contractors across the UK."
          primary={{ href: '/booking', label: 'BOOK AN APPOINTMENT' }}
          secondary={{ href: '/quote', label: 'GET A QUOTE' }}
        />
      </main>
      <Footer />
    </>
  );
}
