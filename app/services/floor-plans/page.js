'use client';

import Link from 'next/link';
import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';
import {
  PageHero, SectionHead, CardGrid, CheckList, Steps, QuotePanel,
  StatsBand, FaqSection, CTABanner,
} from '@/components/PageParts';
import {
  ArrowRight, LayoutGrid, Home, Ruler, Building, Building2, Users, FileCheck,
  Clock, PoundSterling, Scale, Eye, Camera, Gavel, ShieldCheck, Layers,
} from 'lucide-react';

/* ---------- Data ---------- */
const included = [
  '2D floor plans drawn to RICS measuring standards (IPMS / GIA)',
  'Accurate room dimensions and total floor area in sq m and sq ft',
  'Doors, windows, kitchens, bathrooms and stairs clearly marked',
  'Compass orientation and furniture layout on request',
  'High-resolution PNG, JPG and vector PDF files ready for property portals',
  'Custom agency logos and colours at no extra cost',
];

const formats = [
  {
    title: '2D Marketing Plans',
    desc: 'The standard black-and-white or colour layout for Rightmove, Zoopla and brochures. Portal studies show listings with a clear floor plan generate up to 30% more buyer and tenant enquiries.',
    bullets: ['Room sizes and total GIA', 'Branded to your agency', 'Delivered in 24 to 48 hours'],
  },
  {
    title: '3D Furnished Plans',
    desc: 'Furnished, colour-rendered views that help buyers picture the space and make a listing stand out.',
    bullets: ['Furnished room renders', 'PNG, JPG and vector PDF', 'Delivered in 24 to 48 hours'],
  },
  {
    title: 'Council HMO Licensing Plans',
    desc: 'Plans prepared for HMO licence applications, verifying statutory minimum room sizes and fire safety layout.',
    bullets: ['6.51 m2 single and 10.22 m2 double bedroom minimums', 'FD30s fire doors and escape routes', 'Smoke alarms and emergency lighting'],
  },
  {
    title: 'HM Land Registry Lease Plans',
    desc: 'Lease and transfer plans drawn to HM Land Registry Practice Guide 40 for registrable leases and title plans.',
    bullets: ['1:100 / 1:200 scale', '1:1250 OS location map', 'Edging and colouring to HMLR rules'],
  },
];

const whoNeeds = [
  { title: 'Estate & Letting Agents', desc: 'Listing-ready floor plans that help properties sell and let faster, with your branding.', Icon: Home },
  { title: 'Landlords & HMO Owners', desc: 'Clear layouts for marketing lettings, and council-ready plans for HMO licensing.', Icon: Building },
  { title: 'Homeowners & Developers', desc: 'Planning a renovation, extension or sale? Start with an accurate as-built plan.', Icon: Ruler },
  { title: 'Solicitors & Conveyancers', desc: 'Lease plans for registrable leases, drawn to Land Registry specification.', Icon: Gavel },
];

const planTypes = [
  { title: '2D Plans', desc: 'A top-down diagram of room layout and sizes, used for planning, marketing and licensing.', Icon: LayoutGrid },
  { title: '3D Plans', desc: 'A rendered, furnished view that helps people visualise the space before viewing.', Icon: Layers },
  { title: 'Photography Bundles', desc: 'Combine a floor plan with property photography for a complete listing pack.', Icon: Camera },
];

const priceFactors = [
  { title: 'Property Size', desc: 'Studio to 5+ bedroom homes. Larger properties take longer to measure and draw.', Icon: Home },
  { title: 'Plan Type', desc: '2D, 3D furnished, HMO or Land Registry lease plans are each priced differently.', Icon: LayoutGrid },
  { title: 'Photography', desc: 'Add 8 to 30 property photos to your plan as a combined package.', Icon: Camera },
  { title: 'Location', desc: 'Prices vary by city. Your exact fixed fee is shown before you book.', Icon: Scale },
];

const prep = [
  'Make sure the surveyor can reach every room, including cupboards and utility spaces',
  'Move any items that block walls or corners where possible',
  'Outdoor areas, garages and outbuildings are usually measured, so unlock them',
  'Lofts are typically not measured unless converted to habitable space',
  'Let us know about any unusual layouts, split levels or extensions in advance',
];

const steps = [
  { title: 'Book a Survey', desc: 'Arrange a convenient time for our surveyor. Same-day bookings are sometimes possible.' },
  { title: 'On-Site Measuring', desc: 'Laser measurement of every room, typically 20 to 40 minutes. Larger family houses take around 45 minutes.' },
  { title: 'Drawn & Checked', desc: 'Your plan is drawn to RICS measuring standards and checked before it is released.' },
  { title: 'Plan Delivered', desc: 'Finished PNG, JPG and vector PDF files land in your inbox within 24 to 48 hours.' },
];

const limitations = [
  'Plans are illustrations for identification purposes only and are not a measured survey',
  'They should not be used for construction, planning applications or furniture purchases',
  'Room sizes are taken at the widest points and may include recesses and fixtures',
  'HMO and lease plans are drawn to the specific standard required by the authority',
];

const why = [
  { title: 'RICS Standard', desc: 'Every plan follows RICS Property Measurement (IPMS / GIA) conventions.', Icon: ShieldCheck },
  { title: 'Laser Accurate', desc: 'Leica laser distometers used on every survey for reliable measurements.', Icon: Ruler },
  { title: 'Fast Turnaround', desc: 'Most plans delivered within 24 to 48 hours of the survey.', Icon: Clock },
  { title: 'Bundle & Save', desc: 'Book with an EPC or EICR in one visit and save up to 15%.', Icon: PoundSterling },
];

const stats = [
  { value: 250, suffix: '+', label: 'Floor Plans Delivered', Icon: FileCheck },
  { value: 24, suffix: '-48hrs', label: 'Avg. Turnaround', Icon: Clock },
  { value: 80, suffix: '+', label: 'Agents Served', Icon: Users },
  { value: 100, suffix: '%', label: 'RICS Standard', Icon: Ruler },
];

const faqs = [
  { q: 'Is a floor plan a legal requirement?', a: 'No. A floor plan is not a legal requirement for selling or letting a home, but it greatly improves marketing. HMO licence applications and registrable leases do require plans to a defined standard.' },
  { q: 'How long does a floor plan survey take on-site?', a: 'Laser measuring takes 20 to 40 minutes for an average 1 to 4 bedroom home, and about 45 minutes for a larger family house. Multi-storey or unusual layouts can take longer. Finished files are emailed within 24 to 48 hours.' },
  { q: 'What does RICS Property Measurement (GIA / IPMS) compliance mean?', a: 'It guarantees that internal floor areas, garages and restricted head-height zones under 1.5m are measured consistently to Royal Institution of Chartered Surveyors standards, so your area is reliable and comparable.' },
  { q: 'Can I combine a Floor Plan and an EPC in one appointment?', a: 'Yes. Our surveyor completes both during a single visit of around 45 minutes, saving you money and ensuring the floor area on your listing matches your EPC certificate.' },
  { q: 'Do your HMO floor plans meet local council licensing rules?', a: 'Yes. Every HMO plan plots exact bedroom square metres, ceiling heights, fire escape routes, FD30s doors, emergency lighting and interlinked detectors, to the standard councils expect.' },
  { q: 'Can I reuse an old floor plan?', a: 'Most agents will not accept an old or home-drawn plan because of accuracy and accountability concerns. A fresh, professionally measured plan protects you and speeds up listing approval.' },
  { q: 'Can I draw a floor plan myself?', a: 'You can, but accurate measuring is harder than it looks and many agents and portals reject plans that were not produced professionally. A laser-measured plan is usually quicker and more credible.' },
  { q: 'Do you provide editable CAD (.dwg) files and agency branding?', a: 'Yes. Custom estate agency logos and colours are included at no extra cost, and editable AutoCAD (.dwg / .dxf) files can be added during booking.' },
  { q: 'What does a floor plan cost?', a: 'Pricing depends on property size, plan type, whether you want 3D and any photography. Use the instant price form on this page to see your exact fixed fee.' },
];

/* ---------- Page ---------- */
export default function FloorPlansPage() {
  return (
    <>
      <Navbar />
      <main>
        <PageHero
          eyebrow="FLOOR PLAN SERVICES"
          title="Accurate, Laser-Measured RICS Floor Plans"
          highlight="That Sell & Let Properties Faster"
          intro="A RICS-standard floor plan is a precision, laser-measured scale diagram showing room dimensions, layout flow, window and door positions and total Gross Internal Area (GIA) in square metres and square feet. We deliver four formats in 24 to 48 hours."
          image="https://images.unsplash.com/photo-1608303588026-884930af2559?fm=jpg&q=80&w=2600&auto=format&fit=crop"
          imageAlt="Architectural blueprints on a desk"
          primary={{ href: '/booking', label: 'BOOK AN APPOINTMENT' }}
          secondary={{ href: '/quote', label: 'GET A QUOTE' }}
          Icon={LayoutGrid}
          features={[
            { label: 'RICS Standard', desc: 'Precise, industry-compliant measuring', Icon: Ruler },
            { label: '2D & 3D Options', desc: 'Furnished renders available on request', Icon: LayoutGrid },
            { label: '48hr Delivery', desc: 'High-res files ready for listings', Icon: Home },
          ]}
        />

        {/* INSTANT PRICE */}
        <section className="bg-white pt-16 pb-8 px-6">
          <QuotePanel
            service="floor-plan"
            title="Get Your Fixed Floor Plan Price in 60 Seconds"
            intro="Choose your plan type and property size to see an exact fee, with optional 3D and photography."
            fields={[
              { name: 'plan', label: 'SERVICE', options: ['2D floor plan', '3D furnished plan', 'HMO licensing plan', 'Land Registry lease plan', 'Floor plan + photography'] },
              { name: 'size', label: 'PROPERTY SIZE', options: ['Studio', '1 bedroom', '2 bedrooms', '3 bedrooms', '4 bedrooms', '5+ bedrooms', 'Commercial'] },
              { name: 'photos', label: 'PHOTOS (OPTIONAL)', options: ['None', '8 photos', '15 photos', '20 photos', '30 photos'] },
              { name: 'postcode', label: 'POSTCODE', placeholder: 'M1 1AA' },
            ]}
          />
        </section>

        {/* WHAT IS A FLOOR PLAN + INCLUDED */}
        <section className="bg-white py-24">
          <div className="max-w-content mx-auto px-6 grid lg:grid-cols-2 gap-16 items-center">
            <div>
              <p className="text-gold-dark text-sm font-bold tracking-[0.25em] mb-3">WHAT'S INCLUDED</p>
              <h2 className="font-sans text-3xl sm:text-4xl font-extrabold text-navy leading-tight mb-5">
                Listing-Ready Plans, Every Time
              </h2>
              <p className="text-navy/65 leading-relaxed mb-6">
                A floor plan shows buyers and tenants how a property flows before they visit. It is now treated as just as important as professional photography, and many portals expect one with every listing.
              </p>
              <CheckList items={included} />
            </div>
            <div className="bg-navy-dark rounded-2xl p-10">
              <LayoutGrid size={32} className="text-gold mb-4" />
              <h3 className="text-white font-bold text-2xl mb-3">Bundle &amp; Save</h3>
              <p className="text-white/60 mb-6 leading-relaxed">
                Combine your floor plan with an EPC or EICR booking in one visit. It reduces disruption, keeps floor areas consistent across documents and saves up to 15% on our full compliance package.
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
            <SectionHead eyebrow="CHOOSE YOUR FORMAT" title="Plans Built Around Your Needs" />
            <CardGrid items={formats} cols={4} />
          </div>
        </section>

        {/* WHO NEEDS IT */}
        <section className="bg-navy-dark py-24">
          <div className="max-w-content mx-auto px-6">
            <SectionHead dark eyebrow="WHO NEEDS A FLOOR PLAN" title="Is This Service For You?" />
            <CardGrid items={whoNeeds} cols={4} dark />
          </div>
        </section>

        {/* PLAN TYPES */}
        <section className="bg-white py-24">
          <div className="max-w-content mx-auto px-6">
            <SectionHead
              eyebrow="2D, 3D & MORE"
              title="Types of Floor Plan Explained"
              intro="Most listings use a 2D plan. Add a 3D render or photography to make a property stand out online."
            />
            <CardGrid items={planTypes} cols={3} />
          </div>
        </section>

        {/* PROCESS */}
        <section className="bg-white py-24 border-t border-navy/5">
          <div className="max-w-content mx-auto px-6">
            <SectionHead eyebrow="THE PROCESS" title="From Booking to Finished Plan" />
            <Steps steps={steps} cols={4} />
          </div>
        </section>

        {/* PREP + LIMITATIONS */}
        <section className="bg-navy-dark py-24">
          <div className="max-w-content mx-auto px-6 grid lg:grid-cols-2 gap-16">
            <div>
              <p className="text-gold text-sm font-bold tracking-[0.25em] mb-3">BEFORE THE VISIT</p>
              <h2 className="font-sans text-3xl font-extrabold text-white leading-tight mb-6">How to Prepare for Your Appointment</h2>
              <CheckList items={prep} dark />
            </div>
            <div>
              <p className="text-gold text-sm font-bold tracking-[0.25em] mb-3">GOOD TO KNOW</p>
              <h2 className="font-sans text-3xl font-extrabold text-white leading-tight mb-6">What a Floor Plan Is (and Is Not)</h2>
              <CheckList items={limitations} dark />
            </div>
          </div>
        </section>

        {/* PRICING */}
        <section className="bg-white py-24">
          <div className="max-w-content mx-auto px-6">
            <SectionHead
              eyebrow="FLOOR PLAN COST BY UK LOCATION"
              title="How Much Does a Floor Plan Cost?"
              intro="You see one fixed fee before you book, calculated from the factors below."
            />
            <CardGrid items={priceFactors} cols={4} />
            <div className="text-center mt-12">
              <Link href="/quote" className="inline-flex items-center gap-2 bg-navy text-white font-bold text-sm tracking-wide px-8 py-4 rounded hover:bg-navy-light transition-colors duration-200">
                CHECK YOUR LOCAL PRICE <ArrowRight size={16} />
              </Link>
            </div>
          </div>
        </section>

        {/* WHY US */}
        <section className="bg-white py-20 border-t border-navy/5">
          <div className="max-w-content mx-auto px-6">
            <SectionHead eyebrow="WHY CHOOSE US" title="Measured Properly, Delivered Fast" />
            <CardGrid items={why} cols={4} />
          </div>
        </section>

        {/* RELATED */}
        <section className="bg-white pb-20">
          <div className="max-w-content mx-auto px-6">
            <SectionHead eyebrow="RELATED SERVICES" title="Complete Your Listing Pack" />
            <CardGrid
              cols={3}
              items={[
                { title: 'EPC Certificates', desc: 'Required before marketing. Booked in the same visit as your plan.', Icon: Home, href: '/services/epc', cta: 'VIEW EPC' },
                { title: 'EICR Reports', desc: '5-year electrical safety reports for landlords and HMOs.', Icon: FileCheck, href: '/services/eicr', cta: 'VIEW EICR' },
                { title: 'Property Photography', desc: 'Add 8 to 30 photos to your plan as a combined package.', Icon: Eye, href: '/quote', cta: 'GET A QUOTE' },
              ]}
            />
          </div>
        </section>

        <StatsBand stats={stats} />
        <FaqSection title="Frequently Asked Questions About Floor Plans" faqs={faqs} />
        <CTABanner
          title="Get a Floor Plan That Does Your Listing Justice"
          text="Book a measuring survey and have your plan ready within 48 hours."
          primary={{ href: '/booking', label: 'BOOK AN APPOINTMENT' }}
          secondary={{ href: '/quote', label: 'GET A QUOTE' }}
        />
      </main>
      <Footer />
    </>
  );
}
