'use client';

import Link from 'next/link';
import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';
import {
  PageHero, SectionHead, CardGrid, CheckList, Steps, DataTable,
  StatsBand, FaqSection, CTABanner,
} from '@/components/PageParts';
import {
  ShieldCheck, PoundSterling, MapPin, Target, Award, Users, Building2,
  FileText, ArrowRight, Headset, Home, Eye, Search, Gavel,
} from 'lucide-react';

/* ---------- Data ---------- */
const problems = [
  { title: 'Rushed National Panels', desc: 'Large call-centre portals pass your job to the cheapest subcontractor, who has minutes to spend on your property.', Icon: Gavel },
  { title: 'Inaccurate Certificates', desc: 'Guessing loft insulation or missing heating controls can unfairly drop a rental below the legal Band E, or leave serious electrical faults unrecorded.', Icon: Eye },
  { title: 'Hidden Admin Fees', desc: 'Prices that look cheap are padded with booking, admin and re-issue fees once you are committed.', Icon: PoundSterling },
];

const values = [
  { title: 'Integrity', desc: 'Honest assessments, no shortcuts, no inflated reports, just accurate compliance you can rely on.', Icon: ShieldCheck },
  { title: 'Precision', desc: 'Every certificate follows strict RICS and government-accredited standards to the letter.', Icon: Target },
  { title: 'Accessibility', desc: 'Transparent, fixed pricing with no hidden fees. Quality compliance should not cost a fortune.', Icon: PoundSterling },
  { title: 'Local Focus', desc: 'We know Manchester\'s housing stock inside out, from Victorian terraces to new-build apartments.', Icon: MapPin },
];

const whatWeDo = [
  { title: 'Residential Compliance', desc: 'EPCs, EICRs and floor plans for homeowners, landlords and letting agents across Greater Manchester and the UK.', Icon: Home },
  { title: 'Commercial Compliance', desc: 'Electrical safety, SBEM energy certification and NIA/GIA plans for offices, shops and mixed-use buildings.', Icon: Building2 },
  { title: 'New Build & Part L', desc: 'Air tightness testing and EPCs for developers and contractors, coordinated with Building Control sign-off.', Icon: FileText },
  { title: 'Portfolio Support', desc: 'Ongoing compliance management for landlords and agents handling multiple properties at once.', Icon: ShieldCheck },
];

const approach = [
  'We book you in fast, with most appointments confirmed within 24 hours of enquiry',
  'One assessor, start to finish, no handoffs and no repeated explanations',
  'Every report is double-checked before it reaches your inbox',
  'Plain-English write-ups so you actually understand what you are looking at',
  'A real phone number and a real person if you have questions afterwards',
];

const vetting = [
  { title: 'Check Accreditation', desc: 'We verify active registration with Elmhurst, Stroma, NICEIC, NAPIT, RICS or ATTMA before any assessor joins.' },
  { title: 'Confirm Insurance', desc: 'Professional indemnity and public liability cover is confirmed and renewed annually.' },
  { title: 'Review Sample Reports', desc: 'New assessors submit sample jobs which our quality team reviews line by line.' },
  { title: 'Ongoing Audits', desc: 'Random file audits and client feedback keep standards high on every job.' },
];

const team = [
  { title: 'Domestic & Commercial Energy Assessors (DEA / NDEA)', desc: 'Elmhurst and Stroma accredited assessors lodging official EPCs on the GOV.UK register.', Icon: Home },
  { title: 'NICEIC Registered Electricians', desc: 'BS 7671 (18th Edition) and City & Guilds 2391 qualified inspectors carrying out dead and live circuit testing.', Icon: ShieldCheck },
  { title: 'RICS-Standard Property Surveyors', desc: 'Trained surveyors using Leica laser distometers to draw 2D, 3D, HMO and Land Registry lease plans.', Icon: Target },
  { title: 'ATTMA Air Tightness Engineers', desc: 'Calibrated blower door specialists testing new builds and commercial envelopes to Approved Document L standards.', Icon: Headset },
];

const accreditations = [
  ['Elmhurst Energy / Stroma', 'Domestic and non-domestic EPCs', 'Registered assessors lodge on the GOV.UK register'],
  ['NICEIC / NAPIT', 'EICR and electrical testing', 'Testing to BS 7671 (18th Edition)'],
  ['RICS standards (IPMS / GIA)', 'Floor plans and measured surveys', 'Consistent, comparable floor areas'],
  ['ATTMA TS L1 / TS L2', 'Part L air tightness testing', 'Calibrated blower door equipment'],
];

const guarantee = [
  { title: 'Fixed Prices', desc: 'The fee you see is the fee you pay.', Icon: PoundSterling },
  { title: 'Free Re-lodge', desc: 'Send evidence within 14 days and we update your EPC free.', Icon: FileText },
  { title: 'Keys Collected Free', desc: 'We collect keys from your agent at no extra cost.', Icon: Search },
  { title: 'Ongoing Support', desc: 'A real person to call before and after your visit.', Icon: Headset },
];

const areas = [
  'Manchester City Centre', 'Salford', 'Stockport', 'Trafford',
  'Bolton', 'Oldham', 'Rochdale', 'Tameside', 'Bury', 'Wigan',
];

const nationwide = ['Greater London', 'Birmingham', 'Liverpool', 'Leeds', 'Sheffield', 'Cardiff', 'Bristol', 'Edinburgh', 'Newcastle'];

const stats = [
  { value: 250, suffix: '+', label: 'Happy Clients', Icon: Users },
  { value: 900, suffix: '+', label: 'Reports Completed', Icon: FileText },
  { value: 5, suffix: '+', label: 'Years Experience', Icon: Building2 },
  { value: 4.9, suffix: '/5', label: 'Customer Rated', Icon: Award },
];

const faqs = [
  { q: 'Are your assessors and electricians genuinely accredited?', a: 'Yes. Every specialist holds active accreditation with Elmhurst, Stroma, NICEIC, NAPIT, RICS or ATTMA, and their registration number is printed on every certificate we issue.' },
  { q: 'Do you work with letting agents and portfolio landlords as well as homeowners?', a: 'Yes. Alongside individual home sellers, we support buy-to-let landlords, HMO licence holders, estate agents, conveyancing solicitors and construction contractors across the UK.' },
  { q: 'Do you cover areas outside Manchester?', a: 'Yes. While our coordination hub is in Manchester, our assessor network covers Greater London, Birmingham, Liverpool, Leeds, Sheffield, Cardiff, Bristol, Edinburgh, Newcastle and surrounding towns nationwide.' },
  { q: 'What happens if I find boiler or insulation paperwork after my EPC visit?', a: 'Every report undergoes a two-stage internal check. If you supply verifiable documentary evidence within 14 days of issue, we update and re-lodge your certificate free of charge.' },
  { q: 'How do you keep your regional pricing competitive?', a: 'By scheduling appointments directly with local assessors clustered in each city, we eliminate middleman agency mark-ups and pass the savings directly to you.' },
  { q: 'How quickly can I book and get my report?', a: 'Most appointments are confirmed within 24 hours of enquiry, same-day and next-day slots are often available, and reports are delivered as digital PDFs within 24 to 48 hours.' },
  { q: 'Who will actually attend my property?', a: 'One qualified specialist, start to finish. You will know who is coming and what they are accredited for before the appointment.' },
];

/* ---------- Page ---------- */
export default function AboutPage() {
  return (
    <>
      <Navbar />
      <main>
        <PageHero
          center
          eyebrow="ABOUT MANCHESTER CERTIFY"
          title="Accredited Property Compliance"
          highlight="Specialists You Can Rely On"
          intro="We help homeowners, private landlords, HMO operators, letting agents and commercial property managers across Manchester and the wider UK stay safe, legal and compliant, with 24 to 48 hour turnarounds, clear regional pricing and double-checked reporting on every job."
          image="https://images.unsplash.com/photo-1657700819262-18792be64208?fm=jpg&q=80&w=2600&auto=format&fit=crop"
          primary={{ href: '/booking', label: 'BOOK AN APPOINTMENT' }}
          secondary={{ href: '/services', label: 'VIEW OUR SERVICES' }}
          pills={areas}
        />

        {/* MISSION */}
        <section className="bg-white py-24">
          <div className="max-w-content mx-auto px-6 text-center max-w-3xl">
            <p className="text-gold-dark text-sm font-bold tracking-[0.25em] mb-3">OUR MISSION</p>
            <h2 className="font-sans text-3xl sm:text-4xl font-extrabold text-navy leading-tight mb-6">
              To Be the First Call You Make for Property Compliance
            </h2>
            <p className="text-navy/65 leading-relaxed text-lg mb-8">
              Finding a reliable, accredited assessor should not be stressful. We built Manchester Certify so landlords, homeowners and agents can book vetted local specialists directly, see a fixed price upfront and receive accurate paperwork fast.
            </p>
            <Link href="/booking" className="inline-flex items-center gap-2 bg-navy text-white font-bold text-sm tracking-wide px-7 py-3.5 rounded hover:bg-navy-light transition-colors duration-200">
              START A BOOKING <ArrowRight size={16} />
            </Link>
          </div>
        </section>

        {/* OUR STORY */}
        <section className="bg-white py-24 border-t border-navy/5">
          <div className="max-w-content mx-auto px-6 grid lg:grid-cols-2 gap-16 items-center">
            <div>
              <p className="text-gold-dark text-sm font-bold tracking-[0.25em] mb-3">OUR STORY</p>
              <h2 className="font-sans text-3xl sm:text-4xl font-extrabold text-navy leading-tight mb-5">
                Built by Assessors Who Care About Accuracy, Not Box-Ticking
              </h2>
              <p className="text-navy/70 leading-relaxed mb-4">
                Manchester Certify started because too many property owners were receiving rushed, inaccurate certificates from national panels that treated compliance as a 10-minute box-ticking exercise.
              </p>
              <p className="text-navy/70 leading-relaxed mb-4">
                When an assessor guesses loft insulation depth or overlooks heating controls, a rental property can unfairly drop below the legal MEES Band E threshold or leave serious electrical faults unrecorded. We built a better alternative: vetted local specialists, calibrated test equipment, two-stage quality checks and straightforward booking across every major UK city.
              </p>
              <Link href="/contact" className="inline-flex items-center gap-2 bg-navy text-white font-bold text-sm tracking-wide px-7 py-3.5 rounded hover:bg-navy-light transition-colors duration-200 mt-4">
                GET IN TOUCH <ArrowRight size={16} />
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

        {/* PROBLEMS WE SOLVE */}
        <section className="bg-navy-dark py-24">
          <div className="max-w-content mx-auto px-6">
            <SectionHead
              dark
              eyebrow="THE PROBLEM WE SOLVE"
              title="Why Property Owners Switch to Us"
              intro="Compliance should protect you, not become another source of stress."
            />
            <CardGrid items={problems} cols={3} dark />
          </div>
        </section>

        {/* WHAT WE DO */}
        <section className="bg-white py-24">
          <div className="max-w-content mx-auto px-6">
            <SectionHead eyebrow="WHAT WE DO" title="Compliance Across Every Property Type" />
            <CardGrid items={whatWeDo} cols={4} />
          </div>
        </section>

        {/* VALUES */}
        <section className="bg-navy-dark py-24">
          <div className="max-w-content mx-auto px-6">
            <SectionHead dark eyebrow="WHAT WE STAND FOR" title="Our Core Values" />
            <CardGrid items={values} cols={4} dark />
          </div>
        </section>

        <StatsBand stats={stats} dark={false} />

        {/* APPROACH */}
        <section className="bg-white py-24">
          <div className="max-w-content mx-auto px-6 grid lg:grid-cols-2 gap-16 items-center">
            <div className="rounded-2xl overflow-hidden shadow-2xl order-2 lg:order-1">
              <img
                src="https://images.unsplash.com/photo-1608303588026-884930af2559?fm=jpg&q=80&w=1200&auto=format&fit=crop"
                alt="Reviewing property compliance documents"
                className="w-full h-[420px] object-cover"
              />
            </div>
            <div className="order-1 lg:order-2">
              <p className="text-gold-dark text-sm font-bold tracking-[0.25em] mb-3">OUR APPROACH</p>
              <h2 className="font-sans text-3xl sm:text-4xl font-extrabold text-navy leading-tight mb-6">
                Compliance Without the Hassle
              </h2>
              <CheckList items={approach} />
              <Link href="/how-it-works" className="inline-flex items-center gap-2 bg-navy text-white font-bold text-sm tracking-wide px-7 py-3.5 rounded hover:bg-navy-light transition-colors duration-200 mt-8">
                SEE HOW IT WORKS <ArrowRight size={16} />
              </Link>
            </div>
          </div>
        </section>

        {/* VETTING */}
        <section className="bg-navy-dark py-24">
          <div className="max-w-content mx-auto px-6">
            <SectionHead
              dark
              eyebrow="HOW WE VET OUR SPECIALISTS"
              title="Only Qualified People Attend Your Property"
            />
            <Steps steps={vetting} dark cols={4} />
          </div>
        </section>

        {/* TEAM */}
        <section className="bg-white py-24">
          <div className="max-w-content mx-auto px-6">
            <SectionHead eyebrow="OUR TEAM" title="Qualified People Behind Every Report" />
            <CardGrid items={team} cols={4} />
          </div>
        </section>

        {/* ACCREDITATIONS */}
        <section className="bg-white pb-24">
          <div className="max-w-content mx-auto px-6">
            <SectionHead
              eyebrow="ACCREDITATIONS & STANDARDS"
              title="The Schemes and Standards We Work To"
            />
            <DataTable columns={['Body / standard', 'Covers', 'Why it matters']} rows={accreditations} />
          </div>
        </section>

        {/* GUARANTEE */}
        <section className="bg-navy-dark py-24">
          <div className="max-w-content mx-auto px-6">
            <SectionHead dark eyebrow="OUR PROMISE" title="What You Can Count On" />
            <CardGrid items={guarantee} cols={4} dark />
          </div>
        </section>

        {/* COVERAGE */}
        <section className="bg-white py-24">
          <div className="max-w-content mx-auto px-6 text-center">
            <SectionHead
              eyebrow="WHERE WE WORK"
              title="Based in Manchester, Serving the UK"
              intro="Our coordination hub is in Greater Manchester, with local assessors across major UK cities."
            />
            <p className="text-navy font-bold text-sm tracking-wide mb-4">GREATER MANCHESTER</p>
            <div className="flex flex-wrap justify-center gap-3 mb-10">
              {areas.map((a) => (
                <span key={a} className="text-navy/70 text-xs font-semibold tracking-wide bg-gold/10 border border-gold/30 rounded-full px-4 py-2">{a}</span>
              ))}
            </div>
            <p className="text-navy font-bold text-sm tracking-wide mb-4">NATIONWIDE</p>
            <div className="flex flex-wrap justify-center gap-3">
              {nationwide.map((a) => (
                <span key={a} className="text-navy/70 text-xs font-semibold tracking-wide bg-navy/5 border border-navy/10 rounded-full px-4 py-2">{a}</span>
              ))}
            </div>
          </div>
        </section>

        <FaqSection title="Common Questions About Manchester Certify" faqs={faqs} />
        <CTABanner
          title="Ready to Work With a Team You Can Trust?"
          text="Book your assessment today and see why Manchester's landlords and homeowners choose us."
          primary={{ href: '/booking', label: 'BOOK AN APPOINTMENT' }}
          secondary={{ href: '/contact', label: 'CONTACT US' }}
        />
      </main>
      <Footer />
    </>
  );
}
