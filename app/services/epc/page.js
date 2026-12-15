'use client';

import Link from 'next/link';
import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';
import {
  PageHero, SectionHead, CardGrid, CheckList, Steps, QuotePanel,
  StatsBand, FaqSection, CTABanner,
} from '@/components/PageParts';
import {
  ArrowRight, Home, FileCheck, Scale, PoundSterling, TrendingUp, Users, Clock,
  Building2, Gavel, Search, Lightbulb, Wind, Thermometer, Sun, Droplets,
} from 'lucide-react';

/* ---------- Data ---------- */
const whoNeeds = [
  { title: 'Selling a Home', desc: 'A valid EPC must be commissioned before marketing starts and handed to buyers free of charge. The rating must also appear in your online and printed advertising.', Icon: Home },
  { title: 'Letting a Property', desc: 'Required before you advertise or let to new tenants. Rental homes in England and Wales must currently reach at least Band E unless a valid exemption is registered.', Icon: FileCheck },
  { title: 'New Builds & Conversions', desc: 'A new dwelling needs an EPC on completion, lodged by an accredited assessor using the SAP data produced at design and as-built stage.', Icon: Building2 },
  { title: 'Commercial Premises', desc: 'Shops, offices, warehouses and mixed-use buildings need a non-domestic EPC (SBEM) when built, sold or let. Larger or complex buildings need a more detailed survey.', Icon: Scale },
];

const ratingBands = [
  { code: 'A', title: 'SAP 92 to 100', desc: 'Exceptional efficiency. Typically modern low-carbon homes with heat pumps, solar PV and excellent insulation.' },
  { code: 'B', title: 'SAP 81 to 91', desc: 'High efficiency. Standard for new-build houses and flats built under recent Part L rules.' },
  { code: 'C', title: 'SAP 69 to 80', desc: 'Good efficiency. The level the UK Government has proposed as the future minimum for private rentals (planned for 2030).' },
  { code: 'D', title: 'SAP 55 to 68', desc: 'The England and Wales average. Common in upgraded Victorian, Edwardian and post-war homes.' },
  { code: 'E', title: 'SAP 39 to 54', desc: 'Minimum legal rental threshold under current MEES rules in England and Wales.' },
  { code: 'F', title: 'SAP 21 to 38', desc: 'Below the letting standard. Cannot be let unless upgraded or covered by a registered exemption.' },
  { code: 'G', title: 'SAP 1 to 20', desc: 'Lowest efficiency. Needs immediate insulation or heating upgrades before the property can be let.' },
];

const essentials = [
  { title: 'Rating & SAP Score', desc: 'Your current and potential energy efficiency rating from A to G, with the SAP score (1 to 100) behind it.', Icon: Scale },
  { title: 'Running Costs', desc: 'Estimated 3-year heating, hot water and lighting costs, so buyers and tenants can compare homes fairly.', Icon: PoundSterling },
  { title: 'Environmental Impact', desc: 'Estimated CO2 emissions and primary energy use per square metre of floor area.', Icon: Sun },
  { title: 'Feature Breakdown', desc: 'Walls, roof, windows, floor, heating, controls, hot water and lighting graded from Very Good to Very Poor, with "assumed" where something could not be inspected.', Icon: FileCheck },
  { title: 'Costed Recommendations', desc: 'Step-by-step upgrades with indicative installation costs, yearly savings and the rating you could reach.', Icon: TrendingUp },
  { title: 'Assessor & Certificate Details', desc: 'Assessor name and accreditation scheme, the certificate expiry date and your unique 20-digit Report Reference Number (RRN).', Icon: Gavel },
];

const checks = [
  'Room-by-room laser measurements of the floor area and heat-loss perimeter',
  'Wall construction (solid, cavity, timber frame) and any insulation present',
  'Loft insulation depth and roof type',
  'Window type, glazing and frame material',
  'Boiler or heat pump make and model, plus heating controls and cylinder',
  'Fixed lighting (percentage of low-energy or LED fittings)',
  'Renewables such as solar PV, solar thermal or biomass',
  'Floor construction, extensions and conservatories',
];

const penalties = [
  { title: 'Marketing Without an EPC', desc: 'A fixed penalty of £200 per dwelling can be issued by Trading Standards if you market a home without a valid EPC.', Icon: Gavel },
  { title: 'Renting Below Band E', desc: 'Letting a residential property below Band E without a valid exemption can lead to council penalties of up to £5,000 per property.', Icon: Home },
  { title: 'Commercial Buildings', desc: 'Non-domestic fines are set at 12.5% of rateable value (minimum £500, maximum £5,000) for the missing EPC. MEES breaches can reach £150,000.', Icon: Building2 },
];

const priceFactors = [
  { title: 'Location', desc: 'Prices vary by city and region, reflecting travel time and local assessor demand.', Icon: Search },
  { title: 'Property Type', desc: 'Flats, terraced and detached houses, new builds and extensions are priced differently.', Icon: Home },
  { title: 'Bedrooms or Floor Area', desc: 'Domestic prices follow bedroom count. Commercial prices follow floor area in m2.', Icon: Scale },
  { title: 'Turnaround', desc: 'Same-day and next-day slots are available where assessor diary space allows.', Icon: Clock },
];

const exemptions = [
  'The cheapest upgrade would cost more than the £3,500 cost cap (including VAT), or you have spent the cap and still cannot reach Band E',
  'A tenant, lender or other third party has refused consent for the work',
  'A suitably qualified surveyor reports the work would reduce the property value by more than 5%',
  'You have recently become the landlord (a temporary 6-month exemption applies)',
  'All relevant energy-efficiency improvements have been made but the property still cannot reach Band E',
  'Registered exemptions last 5 years and must be logged on the PRS Exemptions Register',
];

const obligations = [
  'Give a copy of the EPC to buyers or tenants free of charge at the earliest opportunity',
  'Show the energy rating in all advertising, including online portals and printed brochures',
  'Commission the EPC before marketing begins, not after an offer is made',
  'Use an accredited assessor, new-build EPCs must be lodged by a registered DEA',
  'Reuse the same EPC for multiple sales or tenancies while it remains valid for 10 years',
  'Commission a new EPC if you make major upgrades that change the rating',
];

const steps = [
  { title: 'Book Online', desc: 'Tell us your property type, bedrooms and postcode. Your fixed price is shown before you confirm.' },
  { title: 'Choose a Slot', desc: 'Pick a date and time that suits you. Same-day and next-day appointments are often available.' },
  { title: 'Assessor Visits', desc: 'Your accredited assessor surveys the property in 20 to 60 minutes, depending on size.' },
  { title: 'Data Is Processed', desc: 'Measurements and photos go into approved software, which calculates your SAP rating.' },
  { title: 'Quality Check', desc: 'Every report is checked a second time before it is lodged on the register.' },
  { title: 'Certificate Delivered', desc: 'Your PDF is emailed within 24 to 48 hours and is searchable on the GOV.UK register.' },
];

const improvements = [
  { title: 'Loft Insulation', desc: 'Topping up to 270mm is one of the cheapest ways to gain a rating band.', Icon: Home },
  { title: 'Wall Insulation', desc: 'Cavity fill or internal and external solid wall insulation cuts heat loss sharply.', Icon: Building2 },
  { title: 'Double or Triple Glazing', desc: 'Replacing single glazing improves comfort and the window score.', Icon: Wind },
  { title: 'Draught-Proofing', desc: 'Sealing doors, windows and chimneys is low cost and quick.', Icon: Wind },
  { title: 'LED Lighting', desc: 'Moving to 100% low-energy fittings gives a quick, inexpensive points boost.', Icon: Lightbulb },
  { title: 'Heating Controls', desc: 'Programmable thermostats, TRVs and zone controls improve the heating score.', Icon: Thermometer },
  { title: 'Hot Water Cylinder', desc: 'A properly insulated cylinder with a thermostat reduces standing losses.', Icon: Droplets },
  { title: 'Solar PV & Heat Pumps', desc: 'Renewables give the largest jump, taking homes towards Band B or A.', Icon: Sun },
];

const related = [
  { title: 'Floor Plans', desc: 'Pair your EPC with a RICS-standard plan in one visit so the floor area matches everywhere.', Icon: Home, href: '/services/floor-plans', cta: 'VIEW FLOOR PLANS' },
  { title: 'EICR Reports', desc: 'Landlords also need a 5-year electrical safety report. Book it alongside your EPC.', Icon: FileCheck, href: '/services/eicr', cta: 'VIEW EICR' },
  { title: 'Compliance Bundles', desc: 'EPC, EICR and floor plan in a single coordinated visit with up to 15% off.', Icon: PoundSterling, href: '/services/compliance', cta: 'VIEW BUNDLES' },
];

const stats = [
  { value: 500, suffix: '+', label: 'EPCs Issued', Icon: FileCheck },
  { value: 24, suffix: 'hrs', label: 'Avg. Turnaround', Icon: Clock },
  { value: 250, suffix: '+', label: 'Landlords Served', Icon: Users },
  { value: 10, suffix: ' Years', label: 'Certificate Validity', Icon: TrendingUp },
];

const faqs = [
  { q: 'Is an EPC a legal requirement in the UK?', a: 'Yes. A valid EPC is legally required whenever a residential or commercial property is built, sold or rented, and it must be commissioned before marketing begins. Some buildings are exempt, such as certain temporary or very small structures, but most homes and commercial units need one.' },
  { q: 'How much does an EPC cost?', a: 'The price depends on your location, property type and the number of bedrooms (or floor area for commercial buildings). Use the instant price form on this page to see your exact fixed fee before you book. There are no hidden extras.' },
  { q: 'How do the A to G ratings work?', a: 'The rating is based on your SAP score from 1 to 100. Band A is the most efficient and Band G the least. The average home in England and Wales sits in Band D, and most older properties fall in Bands D to E.' },
  { q: 'What does the assessor check during the visit?', a: 'The assessor takes laser measurements of every room and records wall construction, loft insulation depth, window glazing, boiler or heat pump details, heating controls, hot water and fixed lighting. Photos are taken as evidence.' },
  { q: 'Can my property fail an EPC?', a: 'Home sellers cannot fail an EPC, any grade from A to G satisfies a sale. Private rentals in England and Wales, however, must currently achieve Band E or higher under MEES rules unless a valid exemption is registered.' },
  { q: 'How long does an EPC last?', a: 'An EPC stays valid on the official register for 10 years and can be reused for multiple sales or tenancies in that period. If you make major improvements, a new EPC lets you show off the higher rating.' },
  { q: 'Do listed buildings need an EPC?', a: 'Listed buildings are not automatically exempt. An exemption only applies where required upgrades would unacceptably alter the building\'s character, and solicitors usually advise getting an EPC first to confirm which recommendations are relevant.' },
  { q: 'What are MEES exemptions and the £3,500 cost cap?', a: 'If a rental scores Band F or G and the cheapest qualifying upgrade exceeds £3,500 including VAT (or you spend £3,500 without reaching Band E), you can register a 5-year exemption on the PRS Exemptions Register. Other exemptions cover refused consent and property devaluation.' },
  { q: 'How can I check if my property already has an EPC?', a: 'Search your postcode for free on the GOV.UK Find an Energy Certificate service (England, Wales and Northern Ireland) or the separate Scottish register. You can also contact our team and we will check it for you.' },
  { q: 'Can I book a same-day EPC assessment?', a: 'Yes, subject to assessor availability. Priority same-day and next-day slots are offered across Manchester, London, Birmingham and other major UK cities, and most certificates are delivered within 24 to 48 hours of the visit.' },
];

/* ---------- Page ---------- */
export default function EpcPage() {
  return (
    <>
      <Navbar />
      <main>
        <PageHero
          eyebrow="EPC CERTIFICATES"
          title="Book Your Energy Performance Certificate (EPC) Online"
          highlight="Accredited UK Service"
          intro="An Energy Performance Certificate rates a property from Band A (most efficient) to Band G (least efficient) and lists running costs, CO2 emissions and practical ways to improve. A valid EPC is required whenever a home or commercial building is built, sold or rented, and it stays valid for 10 years."
          image="https://images.unsplash.com/photo-1513584684374-8bab748fbf90?fm=jpg&q=80&w=2600&auto=format&fit=crop"
          imageAlt="Modern residential property"
          primary={{ href: '/booking', label: 'BOOK AN APPOINTMENT' }}
          secondary={{ href: '/quote', label: 'GET A QUOTE' }}
          Icon={Home}
          features={[
            { label: 'A-G Rating', desc: 'Full efficiency scale assessment', Icon: Scale },
            { label: '10-Year Validity', desc: 'Accepted across all UK portals', Icon: FileCheck },
            { label: '24-48hr Delivery', desc: 'Digital PDF straight to your inbox', Icon: PoundSterling },
          ]}
        />

        {/* INSTANT PRICE */}
        <section className="bg-white pt-16 pb-8 px-6">
          <QuotePanel
            service="epc"
            title="Get Your Fixed EPC Price in 60 Seconds"
            intro="Tell us about the property and see your exact fixed fee before you book. No call-back, no hidden fees."
            fields={[
              { name: 'type', label: 'PROPERTY TYPE', options: ['Domestic (house or flat)', 'Non-domestic (commercial)', 'New build', 'Extension or conversion'] },
              { name: 'size', label: 'BEDROOMS / FLOOR AREA', options: ['Studio', '1 bedroom', '2 bedrooms', '3 bedrooms', '4 bedrooms', '5+ bedrooms', 'Commercial (m2)'] },
              { name: 'purpose', label: 'PURPOSE', options: ['Selling', 'Letting', 'New build (SAP)', 'Retrofit or upgrade'] },
              { name: 'postcode', label: 'POSTCODE', placeholder: 'M1 1AA' },
            ]}
          />
        </section>

        {/* WHAT IS AN EPC / WHO NEEDS ONE */}
        <section className="bg-white py-24">
          <div className="max-w-content mx-auto px-6">
            <SectionHead
              eyebrow="DO I NEED ONE?"
              title="Who Legally Needs an EPC"
              intro="Whether you are selling, letting, building or managing a commercial unit, the EPC must be in place before the property goes to market."
            />
            <CardGrid items={whoNeeds} cols={4} />
          </div>
        </section>

        {/* RATING BANDS */}
        <section className="bg-white py-20 border-t border-navy/5">
          <div className="max-w-content mx-auto px-6">
            <SectionHead
              eyebrow="EFFICIENCY STANDARD & UK LETTING STATUS"
              title="EPC Rating Bands (A to G) & MEES Rules"
              intro="Your band is calculated from the SAP score. Here is what each band means for sales and lettings in England and Wales."
            />
            <CardGrid
              items={ratingBands.map((r) => ({ code: r.code, title: r.title, desc: r.desc }))}
              cols={4}
              big
              center
            />
          </div>
        </section>

        {/* ESSENTIAL ELEMENTS */}
        <section className="bg-navy-dark py-24">
          <div className="max-w-content mx-auto px-6">
            <SectionHead
              dark
              eyebrow="WHAT EVERY VALID EPC INCLUDES"
              title="Essential Elements of an EPC"
              intro="Every certificate lodged on the GOV.UK EPC Register contains the following information."
            />
            <CardGrid items={essentials} cols="3x" dark />
          </div>
        </section>

        {/* WHAT THE ASSESSOR CHECKS */}
        <section className="bg-white py-24">
          <div className="max-w-content mx-auto px-6 grid lg:grid-cols-2 gap-16 items-center">
            <div>
              <p className="text-gold-dark text-sm font-bold tracking-[0.25em] mb-3">THE SURVEY</p>
              <h2 className="font-sans text-3xl sm:text-4xl font-extrabold text-navy leading-tight mb-5">
                What Your Assessor Checks on the Day
              </h2>
              <p className="text-navy/65 leading-relaxed mb-6">
                A typical visit takes about 20 minutes for a studio and up to an hour for a large family home. Commercial buildings take longer. The assessor needs access to every room, the loft hatch, the boiler and any extensions.
              </p>
              <CheckList items={checks} />
            </div>
            <div className="bg-navy-dark rounded-2xl p-10">
              <Home size={32} className="text-gold mb-4" />
              <h3 className="text-white font-bold text-2xl mb-3">Help Us Get the Right Rating</h3>
              <p className="text-white/60 mb-5 leading-relaxed">
                Assessors can only record what they can see or evidence. Having these ready can lift an inaccurate rating:
              </p>
              <ul className="space-y-3 mb-7 text-white/70 text-sm">
                <li>Boiler or heat pump installation certificates and manuals</li>
                <li>Invoices for insulation, glazing or solar installs</li>
                <li>Building Control completion certificates for extensions</li>
                <li>Access to the loft and any locked outbuildings</li>
              </ul>
              <p className="text-white/50 text-xs leading-relaxed">
                Supply verifiable documentary evidence within 14 days of issue and we will update and re-lodge your certificate free of charge.
              </p>
            </div>
          </div>
        </section>

        {/* PENALTIES */}
        <section className="bg-navy-dark py-24">
          <div className="max-w-content mx-auto px-6">
            <SectionHead
              dark
              eyebrow="LEGAL PENALTIES"
              title="What Happens Without a Valid EPC"
              intro="An EPC must be commissioned before marketing starts. Penalties apply for both missing certificates and rentals below the minimum standard."
            />
            <CardGrid items={penalties} cols={3} dark />
          </div>
        </section>

        {/* PRICING */}
        <section className="bg-white py-24">
          <div className="max-w-content mx-auto px-6">
            <SectionHead
              eyebrow="EPC COST BY UK LOCATION"
              title="How Much Does an EPC Cost?"
              intro="You see one fixed fee, calculated from the factors below. Local assessors mean no agency mark-ups."
            />
            <CardGrid items={priceFactors} cols={4} />
            <div className="text-center mt-12">
              <Link href="/quote" className="inline-flex items-center gap-2 bg-navy text-white font-bold text-sm tracking-wide px-8 py-4 rounded hover:bg-navy-light transition-colors duration-200">
                CHECK YOUR LOCAL PRICE <ArrowRight size={16} />
              </Link>
            </div>
          </div>
        </section>

        {/* MEES + LEGAL OBLIGATIONS */}
        <section className="bg-white py-24 border-t border-navy/5">
          <div className="max-w-content mx-auto px-6 grid lg:grid-cols-2 gap-16">
            <div>
              <p className="text-gold-dark text-sm font-bold tracking-[0.25em] mb-3">MEES & EXEMPTIONS</p>
              <h2 className="font-sans text-3xl font-extrabold text-navy leading-tight mb-5">
                Minimum Energy Efficiency Standards for Landlords
              </h2>
              <p className="text-navy/65 leading-relaxed mb-4">
                MEES have applied to new lettings since April 2018 and to all existing private tenancies in England and Wales since April 2020. The current minimum is Band E.
              </p>
              <p className="text-navy/65 leading-relaxed mb-6">
                The Government has announced plans to raise the minimum to Band C by 1 October 2030, with a higher spending cap. Rules may change, so check current guidance before relying on these figures. Social housing falls under a separate framework.
              </p>
              <h3 className="text-navy font-bold mb-3">Common MEES exemptions</h3>
              <CheckList items={exemptions} />
            </div>
            <div>
              <p className="text-gold-dark text-sm font-bold tracking-[0.25em] mb-3">YOUR LEGAL OBLIGATIONS</p>
              <h2 className="font-sans text-3xl font-extrabold text-navy leading-tight mb-5">
                What Sellers and Landlords Must Do
              </h2>
              <CheckList items={obligations} />
              <div className="mt-8 border border-gold/40 bg-gold/[0.04] rounded-xl p-6">
                <p className="text-navy font-bold mb-2">Already have an EPC?</p>
                <p className="text-navy/60 text-sm leading-relaxed">
                  Search your postcode on the GOV.UK Find an Energy Certificate service (or the Scottish EPC Register) to see if a valid certificate already exists. If it does, you may not need a new one. We can check for you free of charge.
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* PROCESS */}
        <section className="bg-navy-dark py-24">
          <div className="max-w-content mx-auto px-6">
            <SectionHead dark eyebrow="THE PROCESS" title="Six Simple Steps to Your EPC" />
            <Steps steps={steps} dark cols="3x" />
          </div>
        </section>

        {/* IMPROVING EFFICIENCY */}
        <section className="bg-white py-24">
          <div className="max-w-content mx-auto px-6">
            <SectionHead
              eyebrow="IMPROVE YOUR RATING"
              title="Ways to Make Your Property More Energy Efficient"
              intro="Your report lists upgrades in order of cost and benefit. These are the most common measures."
            />
            <CardGrid items={improvements} cols={4} />
          </div>
        </section>

        {/* RELATED SERVICES */}
        <section className="bg-white py-20 border-t border-navy/5">
          <div className="max-w-content mx-auto px-6">
            <SectionHead eyebrow="RELATED SERVICES" title="Book Together and Save" />
            <CardGrid items={related} cols={3} />
          </div>
        </section>

        <StatsBand stats={stats} />
        <FaqSection title="Frequently Asked Questions About EPC Certificates" faqs={faqs} />
        <CTABanner
          title="Book Your EPC Assessment Today"
          text="Same-day and next-day appointments available across Greater Manchester and major UK cities."
          primary={{ href: '/booking', label: 'BOOK AN APPOINTMENT' }}
          secondary={{ href: '/quote', label: 'GET A QUOTE' }}
        />
      </main>
      <Footer />
    </>
  );
}
