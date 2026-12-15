'use client';

import Link from 'next/link';
import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';
import {
  PageHero, SectionHead, CardGrid, CheckList, Steps, QuotePanel,
  StatsBand, FaqSection, CTABanner,
} from '@/components/PageParts';
import {
  ArrowRight, Zap, ShieldAlert, Home, Building2, Users, FileCheck, Clock,
  Gavel, Eye, Gauge, PlugZap, Flame, Scale, PoundSterling, Search,
} from 'lucide-react';

/* ---------- Data ---------- */
const whoNeeds = [
  { title: 'Landlords & HMO Operators', desc: 'A satisfactory EICR is a legal requirement for every private tenancy in England, renewed at least every 5 years and at each change of tenant if the report is out of date.', Icon: Home },
  { title: 'Homeowners', desc: 'Not a legal duty, but recommended every 10 years (or on moving in) to catch hidden faults. Insurers may query claims where wiring has never been tested.', Icon: ShieldAlert },
  { title: 'Commercial Property', desc: 'Employers must keep electrical systems safe. Offices, shops and workshops usually need an EICR every 5 years, sooner for higher-risk premises.', Icon: Building2 },
  { title: 'Buyers & Sellers', desc: 'Not required for a sale, but surveyors and solicitors often request a report on older properties before exchange of contracts.', Icon: Users },
];

const included = [
  'Full inspection of the property\'s fixed electrical installation',
  'Testing of sockets, switches, wiring, consumer unit and earthing',
  'Residual current device (RCD) and bonding checks',
  'Classification of every observation (C1, C2, C3 or FI)',
  'Clear, jargon-free report explaining any remedial work needed',
  'Issued digitally, valid for 5 years for rentals and 10 years for owner-occupied homes',
];

const stages = [
  { title: '1. Visual Inspection', desc: 'The electrician checks the consumer unit, wiring, accessories, labelling, bonding and earthing for damage, wear, overheating or unsafe DIY work.', Icon: Eye },
  { title: '2. Dead Testing', desc: 'With the supply isolated, circuits are tested for continuity, insulation resistance and polarity. This usually takes the power off for 30 to 45 minutes.', Icon: PlugZap },
  { title: '3. Live Testing', desc: 'With power restored, earth fault loop impedance and prospective fault current are measured to confirm protective devices will operate in time.', Icon: Gauge },
  { title: '4. RCD Testing', desc: 'Every RCD is tested to confirm it trips within the required time, protecting people from electric shock.', Icon: ShieldAlert },
];

const faultCodes = [
  { code: 'C1', desc: 'Danger Present: immediate risk of electric shock or fire. Result: UNSATISFACTORY. The electrician makes it safe on site, with permanent repair required promptly.' },
  { code: 'C2', desc: 'Potentially Dangerous: urgent remedial action required (for example missing RCD protection or earth bonding). Result: UNSATISFACTORY. Repair within 28 days.' },
  { code: 'FI', desc: 'Further Investigation Required: a concealed or unclear issue that needs tracing. Result: UNSATISFACTORY. Must be investigated and resolved within 28 days.' },
  { code: 'C3', desc: 'Improvement Recommended: minor non-compliance with the latest 18th Edition, safe for continued use. Result: SATISFACTORY. Advisory only, no mandatory work.' },
];

const commonFaults = [
  'Poor or missing earthing and bonding to gas and water pipes',
  'No RCD protection on socket circuits or outdoor sockets',
  'Damaged, overheated or poorly terminated cables',
  'Outdated or cracked consumer units and switchgear',
  'Overloaded circuits and daisy-chained extension leads',
  'Unsafe DIY alterations that do not meet BS 7671',
  'Incorrect or missing circuit labelling',
  'Loose connections causing arcing or heat damage',
];

const validity = [
  { title: 'Rented Homes', desc: 'Every 5 years, or sooner if the previous report recommends it. A new report is advised at each new tenancy.', Icon: Home },
  { title: 'Owner-Occupied Homes', desc: 'Every 10 years, and whenever you move in to a property.', Icon: ShieldAlert },
  { title: 'Commercial Premises', desc: 'Usually every 5 years, with shorter intervals for higher-risk environments.', Icon: Building2 },
  { title: 'Caravans & Pools', desc: 'Caravans every 3 years and swimming pool installations every year.', Icon: Zap },
];

const priceFactors = [
  { title: 'Bedrooms', desc: 'Larger homes have more circuits and take longer to test.', Icon: Home },
  { title: 'Number of Circuits', desc: 'Each way on the consumer unit is tested individually.', Icon: Zap },
  { title: 'Consumer Units', desc: 'Additional fuse boards, garages and outbuildings add testing time.', Icon: Gauge },
  { title: 'Location', desc: 'Prices differ by city. Your fixed fee is shown before you book.', Icon: Search },
];

const landlordDuties = [
  'Obtain a satisfactory EICR at least every 5 years from a qualified electrician',
  'Give a copy to existing tenants within 28 days of the inspection',
  'Give a copy to new tenants before they move in',
  'Give a copy to a prospective tenant within 28 days of a written request',
  'Give a copy to the local council within 7 days of a request',
  'Complete any C1, C2 or FI remedial work within 28 days (or sooner if the report says so) and confirm in writing to the tenant and council',
  'Keep the report until the next inspection is complete',
];

const enforcement = [
  { title: 'Council Notice', desc: 'If a landlord fails to act, the council can serve a remedial notice, normally allowing 28 days for non-urgent work.', Icon: Gavel },
  { title: 'Landlord Representations', desc: 'You have 21 days after a notice to make written representations to the local authority.', Icon: FileCheck },
  { title: 'Penalties up to £30,000', desc: 'Financial penalties of up to £30,000 can be imposed for a breach of the regulations. Councils can also carry out urgent work and bill the landlord.', Icon: PoundSterling },
];

const reportContents = [
  'Property and client details, with the extent and limitations of the inspection',
  'Inspector name, registration scheme and company details',
  'Overall assessment: satisfactory or unsatisfactory against BS 7671',
  'Observations list with C1, C2, C3 or FI codes and locations',
  'Full schedule of circuit details and test results',
  'Recommended date for the next inspection',
];

const laws = [
  'Electrical Safety Standards in the Private Rented Sector (England) Regulations 2020',
  'Health and Safety at Work etc. Act 1974',
  'Electricity at Work Regulations 1989',
  'Building Regulations Part P (domestic electrical safety)',
  'Landlord and Tenant Act 1985',
  'BS 7671 (IET Wiring Regulations, 18th Edition)',
];

const afterSteps = [
  { title: 'Book Your Slot', desc: 'Schedule online. Same-day slots are often available across Greater Manchester.' },
  { title: 'Electrician Inspects', desc: 'A qualified NICEIC or NAPIT registered electrician tests every circuit in the property.' },
  { title: 'Certificate Issued', desc: 'Your EICR is delivered digitally within 24 to 48 hours of the inspection.' },
  { title: 'Fix Any Faults', desc: 'If the result is unsatisfactory, we can arrange the remedial work and issue the compliance certificate that proves it.' },
];

const benefits = [
  { title: 'Legal Compliance', desc: 'Meet your obligations under the 2020 regulations and avoid council penalties.', Icon: Gavel },
  { title: 'Safety', desc: 'Find dangerous faults before they cause shock or fire.', Icon: ShieldAlert },
  { title: 'Insurance Protection', desc: 'Show insurers your installation has been tested by a qualified person.', Icon: Scale },
  { title: 'Long-Term Savings', desc: 'Catch problems early and avoid emergency call-outs and damage.', Icon: PoundSterling },
];

const stats = [
  { value: 300, suffix: '+', label: 'EICRs Completed', Icon: FileCheck },
  { value: 24, suffix: '-48hrs', label: 'Avg. Turnaround', Icon: Clock },
  { value: 200, suffix: '+', label: 'Landlords Served', Icon: Users },
  { value: 100, suffix: '%', label: 'NICEIC Registered', Icon: ShieldAlert },
];

const faqs = [
  { q: 'How often do landlords legally need an EICR?', a: 'Private landlords and HMO operators in England must renew their EICR at least every 5 years (or sooner if the report recommends it). They must supply it to existing tenants within 28 days, to new tenants before move-in, and to the local council within 7 days if requested. Wales and Scotland have separate rules.' },
  { q: 'How much does an EICR cost?', a: 'The price depends on your location, the number of bedrooms and circuits, and how many consumer units the property has. Use the instant price form on this page to see your fixed fee before you book. Commercial EICRs are quoted by size and complexity.' },
  { q: 'How long does an EICR take and will the power be turned off?', a: 'A typical 1 to 3 bedroom property takes 1 to 2 hours, while larger or more complex properties can take up to 3 hours. Dead testing requires isolating the main switch for roughly 30 to 45 minutes. Our electrician always gives advance warning.' },
  { q: 'What happens if my property gets an Unsatisfactory EICR?', a: 'You have 28 days to complete any C1, C2 or FI repairs. Once rectified, the electrician issues a Minor Works or Electrical Installation Certificate confirming compliance, so you do not need to pay for a full second EICR.' },
  { q: 'Does an older plastic consumer unit automatically fail an EICR?', a: 'No. If a plastic fuse board is undamaged, has working RCD protection and is not beneath a wooden staircase or in a sole escape route, it normally receives a Code C3 advisory and can still be satisfactory.' },
  { q: 'What is the difference between an EICR and PAT testing?', a: 'An EICR tests the fixed wiring built into the property, while PAT testing checks portable plug-in appliances such as kettles, fridges and washing machines. Both can be booked together in one visit.' },
  { q: 'Who can carry out an EICR?', a: 'A competent, qualified electrician. Ask which approval scheme they belong to, for example NICEIC, NAPIT, Stroma or Elecsa. All our electricians are registered and work to BS 7671 (18th Edition).' },
  { q: 'Do homeowners need an EICR when buying or selling?', a: 'It is not a statutory requirement for a sale, but solicitors and surveyors often request an EICR on older properties before exchange of contracts, and it gives buyers confidence in the installation.' },
  { q: 'Do I need a new EICR for every new tenant?', a: 'Not necessarily. A satisfactory report stays valid for up to 5 years, provided it is still in date and any recommended work has been completed. You must hand the current report to each new tenant before they move in.' },
];

/* ---------- Page ---------- */
export default function EicrPage() {
  return (
    <>
      <Navbar />
      <main>
        <PageHero
          eyebrow="EICR REPORTS"
          title="NICEIC-Registered EICR Electrical"
          highlight="Safety Reports Across the UK"
          intro="An EICR (Electrical Installation Condition Report) is a thorough safety inspection of a building's fixed wiring, consumer unit, earthing, sockets and lighting circuits, carried out to BS 7671 (18th Edition). Private landlords in England must hold a satisfactory EICR at least every 5 years or face council penalties of up to £30,000."
          image="https://images.unsplash.com/photo-1621905251189-08b45d6a269e?fm=jpg&q=80&w=2600&auto=format&fit=crop"
          imageAlt="Electrician installing wiring"
          primary={{ href: '/booking', label: 'BOOK AN APPOINTMENT' }}
          secondary={{ href: '/quote', label: 'GET A QUOTE' }}
          Icon={Zap}
          features={[
            { label: 'Full Circuit Testing', desc: 'Sockets, wiring, consumer unit and earthing', Icon: ShieldAlert },
            { label: '5-10 Year Validity', desc: 'Rental vs. owner-occupied cover', Icon: Home },
            { label: '24-48hr Delivery', desc: 'Digital certificate straight to your inbox', Icon: Building2 },
          ]}
        />

        {/* INSTANT PRICE */}
        <section className="bg-white pt-16 pb-8 px-6">
          <QuotePanel
            service="eicr"
            title="Get Your Fixed EICR Price in 60 Seconds"
            intro="Choose your property details to see an exact fixed fee. Same-day appointments are often available."
            fields={[
              { name: 'type', label: 'PROPERTY TYPE', options: ['Flat', 'Terraced house', 'Semi-detached house', 'Detached house', 'HMO', 'Commercial'] },
              { name: 'beds', label: 'BEDROOMS', options: ['Studio', '1 bedroom', '2 bedrooms', '3 bedrooms', '4 bedrooms', '5+ bedrooms'] },
              { name: 'boards', label: 'CONSUMER UNITS', options: ['1 fuse board', '2 fuse boards', '3+ fuse boards', 'Not sure'] },
              { name: 'postcode', label: 'POSTCODE', placeholder: 'M1 1AA' },
            ]}
          />
        </section>

        {/* WHAT IS AN EICR + INCLUDED */}
        <section className="bg-white py-24">
          <div className="max-w-content mx-auto px-6 grid lg:grid-cols-2 gap-16 items-center">
            <div>
              <p className="text-gold-dark text-sm font-bold tracking-[0.25em] mb-3">WHAT IS AN EICR?</p>
              <h2 className="font-sans text-3xl sm:text-4xl font-extrabold text-navy leading-tight mb-5">
                A Complete Electrical Health Check
              </h2>
              <p className="text-navy/65 leading-relaxed mb-6">
                Over time, wiring wears, accessories loosen and DIY changes creep in. An EICR identifies hazards, overloaded circuits, poor workmanship and earthing or bonding problems, and tells you exactly what is safe and what needs attention.
              </p>
              <CheckList items={included} />
            </div>
            <div className="bg-navy-dark rounded-2xl p-10">
              <Zap size={32} className="text-gold mb-4" />
              <h3 className="text-white font-bold text-2xl mb-3">Legal Requirement for Landlords</h3>
              <p className="text-white/60 mb-6 leading-relaxed">
                Private rentals in England must hold a valid satisfactory EICR for new and renewed tenancies. Businesses must keep installations safe, and homeowners are advised to test every 10 years. Your fixed price is shown before you pay.
              </p>
              <Link href="/booking" className="inline-flex items-center gap-2 bg-gold text-navy font-bold text-sm tracking-wide px-6 py-3.5 rounded hover:bg-gold-light transition-colors duration-200">
                BOOK NOW <ArrowRight size={16} />
              </Link>
            </div>
          </div>
        </section>

        {/* WHO NEEDS IT */}
        <section className="bg-navy-dark py-24">
          <div className="max-w-content mx-auto px-6">
            <SectionHead dark eyebrow="WHO NEEDS AN EICR" title="Is This Certificate For You?" />
            <CardGrid items={whoNeeds} cols={4} dark />
          </div>
        </section>

        {/* TESTING STAGES */}
        <section className="bg-white py-24">
          <div className="max-w-content mx-auto px-6">
            <SectionHead
              eyebrow="HOW THE INSPECTION WORKS"
              title="What the Electrician Checks"
              intro="Appointments last from 30 minutes to around 3 hours depending on property size. The power is switched off briefly for circuit testing."
            />
            <CardGrid items={stages} cols={4} />
          </div>
        </section>

        {/* FAULT CODES */}
        <section className="bg-white py-20 border-t border-navy/5">
          <div className="max-w-content mx-auto px-6">
            <SectionHead
              eyebrow="UNDERSTANDING YOUR REPORT"
              title="EICR Observation Codes Explained (C1, C2, FI & C3)"
              intro="Only C3 still allows a satisfactory result. Any C1, C2 or FI makes the report unsatisfactory until the remedial work is done."
            />
            <CardGrid items={faultCodes.map((f) => ({ code: f.code, title: ' ', desc: f.desc }))} cols={4} big center />
          </div>
        </section>

        {/* COMMON FAULTS */}
        <section className="bg-navy-dark py-24">
          <div className="max-w-content mx-auto px-6 grid lg:grid-cols-2 gap-16 items-center">
            <div>
              <p className="text-gold text-sm font-bold tracking-[0.25em] mb-3">COMMON FINDINGS</p>
              <h2 className="font-sans text-3xl sm:text-4xl font-extrabold text-white leading-tight mb-6">
                Faults an EICR Can Uncover
              </h2>
              <CheckList items={commonFaults} dark />
            </div>
            <div className="bg-white/[0.03] border border-white/10 rounded-2xl p-10">
              <Flame size={32} className="text-gold mb-4" />
              <h3 className="text-white font-bold text-2xl mb-3">Why It Matters</h3>
              <p className="text-white/60 leading-relaxed mb-4">
                Faulty electrics are a leading cause of accidental house fires in the UK. Regular testing is the most reliable way to detect deterioration before it becomes dangerous.
              </p>
              <p className="text-white/60 leading-relaxed">
                Recommendations in the report are not enforceable by themselves, but ignoring them can create liability if an accident follows.
              </p>
            </div>
          </div>
        </section>

        {/* VALIDITY */}
        <section className="bg-white py-24">
          <div className="max-w-content mx-auto px-6">
            <SectionHead eyebrow="HOW LONG IS IT VALID?" title="EICR Validity by Property Type" />
            <CardGrid items={validity} cols={4} />
          </div>
        </section>

        {/* LANDLORD DUTIES */}
        <section className="bg-white py-24 border-t border-navy/5">
          <div className="max-w-content mx-auto px-6 grid lg:grid-cols-2 gap-16">
            <div>
              <p className="text-gold-dark text-sm font-bold tracking-[0.25em] mb-3">LANDLORD CHECKLIST</p>
              <h2 className="font-sans text-3xl font-extrabold text-navy leading-tight mb-6">
                Your Duties After the Inspection
              </h2>
              <CheckList items={landlordDuties} />
            </div>
            <div>
              <p className="text-gold-dark text-sm font-bold tracking-[0.25em] mb-3">THE LAW</p>
              <h2 className="font-sans text-3xl font-extrabold text-navy leading-tight mb-6">
                UK Electrical Safety Legislation
              </h2>
              <CheckList items={laws} />
            </div>
          </div>
        </section>

        {/* ENFORCEMENT */}
        <section className="bg-navy-dark py-24">
          <div className="max-w-content mx-auto px-6">
            <SectionHead
              dark
              eyebrow="IF A PROPERTY FAILS"
              title="Legal Implications of an Unsatisfactory Report"
              intro="C1 or C2 faults must be fixed and confirmed in writing to the tenant and the local authority."
            />
            <CardGrid items={enforcement} cols={3} dark />
          </div>
        </section>

        {/* COST */}
        <section className="bg-white py-24">
          <div className="max-w-content mx-auto px-6">
            <SectionHead
              eyebrow="EICR COST BY UK LOCATION"
              title="How Much Does an EICR Cost?"
              intro="One fixed fee, calculated from the factors below. Regional prices are shown live when you request a quote."
            />
            <CardGrid items={priceFactors} cols={4} />
            <div className="text-center mt-12">
              <Link href="/quote" className="inline-flex items-center gap-2 bg-navy text-white font-bold text-sm tracking-wide px-8 py-4 rounded hover:bg-navy-light transition-colors duration-200">
                CHECK YOUR LOCAL PRICE <ArrowRight size={16} />
              </Link>
            </div>
          </div>
        </section>

        {/* REPORT CONTENTS + BENEFITS */}
        <section className="bg-white py-24 border-t border-navy/5">
          <div className="max-w-content mx-auto px-6 grid lg:grid-cols-2 gap-16">
            <div>
              <p className="text-gold-dark text-sm font-bold tracking-[0.25em] mb-3">YOUR CERTIFICATE</p>
              <h2 className="font-sans text-3xl font-extrabold text-navy leading-tight mb-6">What Your EICR Report Contains</h2>
              <CheckList items={reportContents} />
            </div>
            <div>
              <p className="text-gold-dark text-sm font-bold tracking-[0.25em] mb-3">BENEFITS</p>
              <h2 className="font-sans text-3xl font-extrabold text-navy leading-tight mb-6">Why Regular Testing Pays Off</h2>
              <div className="grid sm:grid-cols-2 gap-6">
                {benefits.map(({ title, desc, Icon }) => (
                  <div key={title} className="flex gap-3.5">
                    <Icon size={26} strokeWidth={1.6} className="text-gold-dark shrink-0 mt-0.5" />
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

        {/* PROCESS */}
        <section className="bg-navy-dark py-24">
          <div className="max-w-content mx-auto px-6">
            <SectionHead dark eyebrow="THE PROCESS" title="From Booking to Certificate" />
            <Steps steps={afterSteps} dark cols={4} />
          </div>
        </section>

        {/* SEE ALSO */}
        <section className="bg-white py-20">
          <div className="max-w-content mx-auto px-6">
            <SectionHead eyebrow="SEE ALSO" title="Complete Your Compliance" />
            <CardGrid
              cols={3}
              items={[
                { title: 'EPC Certificates', desc: 'Required before marketing any property for sale or rent.', Icon: Home, href: '/services/epc', cta: 'VIEW EPC' },
                { title: 'Floor Plans', desc: 'RICS-standard plans for listings, HMO licences and leases.', Icon: Building2, href: '/services/floor-plans', cta: 'VIEW FLOOR PLANS' },
                { title: 'Compliance Bundles', desc: 'EPC, EICR and floor plan in one visit with up to 15% off.', Icon: PoundSterling, href: '/services/compliance', cta: 'VIEW BUNDLES' },
              ]}
            />
          </div>
        </section>

        <StatsBand stats={stats} />
        <FaqSection title="Frequently Asked Questions About EICRs" faqs={faqs} />
        <CTABanner
          title="Stay Electrically Compliant"
          text="Book a certified electrician for your EICR inspection today."
          primary={{ href: '/booking', label: 'BOOK AN APPOINTMENT' }}
          secondary={{ href: '/quote', label: 'GET A QUOTE' }}
        />
      </main>
      <Footer />
    </>
  );
}
