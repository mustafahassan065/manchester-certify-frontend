'use client';

import { useEffect, useState } from 'react';
import Link from 'next/link';
import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';
import { ArrowRight, ArrowLeft } from 'lucide-react';

const FALLBACK_IMG = 'https://images.unsplash.com/photo-1657700819262-18792be64208?fm=jpg&q=80&w=1600&auto=format&fit=crop';
const img = (id, w = 1600) => `https://images.unsplash.com/${id}?fm=jpg&q=80&w=${w}&auto=format&fit=crop`;

/* block types: p = paragraph, ol = numbered list, terms = bold lead + text */
const blogs = [
  {
    slug: 'how-much-does-an-epc-cost-uk',
    label: 'BLOG 1 OF 6 | UK EPC PRICING & COST GUIDE',
    title: 'How Much Does an EPC Cost in the UK? (Complete Landlord & Homeowner Price Guide)',
    seoTitle: 'How Much Does an EPC Cost in the UK? (2026 Price Breakdown)',
    excerpt: 'Wondering how much an EPC certificate costs in the UK? Compare domestic and commercial EPC prices by bedroom size and city, plus how to avoid estate agent markups.',
    image: img('photo-1560518883-ce09059eeffa'),
    alt: 'House keys and a property for sale',
    direct: `Across the UK, a domestic Energy Performance Certificate (EPC) typically costs between £34 and £84 when booked directly with an accredited energy assessor, depending on your city and the number of bedrooms. A studio flat starts at £34 in Greater London and £36 in Manchester, Birmingham, Liverpool, Leeds, Sheffield, and Newcastle, while a two to four bedroom house sits between £49 and £69 across most English cities. Booking directly avoids the £100 to £150+ administration markups often charged by high-street estate agents.`,
    sections: [
      { h: 'Why Do EPC Prices Vary Across the UK?', blocks: [
        { t: 'p', text: `Unlike an MOT for your car, there is no government-set fee for an Energy Performance Certificate. Every accredited Domestic Energy Assessor (DEA) or property compliance firm sets its own tariff based on four practical factors that directly reflect the time and expertise required on-site.` },
        { t: 'p', text: `First, property size and bedroom count play the biggest role. A compact studio apartment in Manchester City Centre or London can be laser-measured and inspected in roughly 20 minutes, whereas a four-bedroom detached house with a loft conversion, conservatory, and multiple extensions takes closer to an hour on-site plus additional RdSAP 10 modelling time.` },
        { t: 'p', text: `Second, regional location affects assessor travel overheads. Major cities with dense housing stock and strong local assessor availability keep starting prices highly competitive. Third, residential homes use the domestic RdSAP 10 methodology, whereas shops, offices, restaurants, and warehouses require a Level 3 or Level 4 Non-Domestic Energy Assessor using SBEM software, priced according to total floor area in square metres (typically starting from £145 for smaller commercial units).` },
        { t: 'p', text: `Finally, how you book makes a substantial difference to your bill. Many estate and letting agents quote £110 to £150 plus VAT for an EPC and then subcontract the visit to a local assessor for £40. You have every legal right to book your Energy Performance Certificate online directly with Manchester Certify and pass the certificate reference number straight to your agent.` },
      ] },
      { h: 'UK Regional EPC Pricing Breakdown by City and Property Size', blocks: [
        { t: 'p', text: `To give you a clear benchmark before you enter your postcode, direct-booking domestic EPC prices across major UK cities follow predictable regional tiers:` },
        { t: 'p', text: `In Greater London, a studio flat starts at £34, properties with up to 2 bedrooms are £64, and homes with up to 4 bedrooms are £69. Across the North West and Midlands, Manchester and Birmingham both start at £36 for a studio, £59 for up to 2 bedrooms, and £67 for up to 4 bedrooms, while Liverpool sits at £36 for a studio, £59 for up to 2 bedrooms, and £65 for up to 4 bedrooms.` },
        { t: 'p', text: `Across Yorkshire, Leeds and Sheffield offer studio EPCs from £36, up to 2 bedrooms at £49, and up to 4 bedrooms at £59. Further afield, Newcastle starts at £36 for a studio, £67 for up to 2 bedrooms, and £69 for up to 4 bedrooms; Cardiff starts at £55 for a studio, £67 for up to 2 bedrooms, and £75 for up to 4 bedrooms; Bristol starts at £59 for a studio, £64 for up to 2 bedrooms, and £69 for up to 4 bedrooms; and Edinburgh starts at £67 for a studio, £75 for up to 2 bedrooms, and £84 for up to 4 bedrooms.` },
      ] },
      { h: 'What Is Included When You Order Your EPC?', blocks: [
        { t: 'p', text: `When you book directly with an Elmhurst or Stroma accredited assessor at Manchester Certify, your fixed upfront quote covers the complete statutory process: the on-site visual and laser survey, mandatory audit photography, RdSAP 10 or SBEM calculation, the official GOV.UK EPC Register lodgement fee (valid for 10 years), digital PDF delivery within 24 to 48 hours, and free key collection from your local letting or estate agent if you cannot attend in person.` },
      ] },
    ],
    faq: [
      { q: 'Can you ever get an EPC for free in the UK?', a: `Every now and then a homeowner asks whether their local council or the government offers a free EPC before putting a house on the market. In truth, there is no free public EPC service for property sales or private landlords. The only time an assessment comes without a direct bill is when a low-income household qualifies for a targeted energy grant such as ECO4, where an installer funds the survey as part of a wider insulation or heating upgrade. For everyone else selling or letting, booking directly with an accredited assessor is the most economical route.` },
      { q: 'Why do estate agents charge so much more than an independent assessor?', a: `When you sign an agency agreement to sell or let a home, the agent will often offer to arrange the EPC on your behalf for convenience. Because that convenience includes their own administrative margin, the final invoice frequently lands between £100 and £150. Yet legally, an EPC from any Elmhurst or Stroma accredited assessor carries the exact same weight on the GOV.UK register. Ordering your own certificate directly saves money and gives you full control over appointment times.` },
      { q: 'Is it worth combining an EPC with a floor plan or EICR?', a: `If you are preparing a property for sale, your agent will almost certainly ask for both an EPC and a RICS-standard floor plan. If you are a landlord welcoming new tenants, you will also need a 5-year NICEIC EICR. Booking those certificates together in a single visit saves up to 15% and avoids asking your tenant to wait in for multiple tradespeople on different days.` },
    ],
  },
  {
    slug: 'how-is-an-epc-calculated-improve-rating',
    label: 'BLOG 2 OF 6 | RDSAP 10 & EPC RATING IMPROVEMENT GUIDE',
    title: 'How Is an EPC Calculated & How to Improve Your Rating from Band E or F to Band C',
    seoTitle: 'How Is an EPC Calculated? Guide to Boosting Your EPC Rating',
    excerpt: 'Learn how UK EPC ratings are calculated using RdSAP 10 SAP points (1-100) and discover 7 practical ways to improve your EPC from Band E or F to Band C.',
    image: img('photo-1513584684374-8bab748fbf90'),
    alt: 'Modern residential property',
    direct: `Domestic Energy Performance Certificates (EPCs) in England and Wales are calculated using the UK Government's RdSAP 10 (Reduced Data Standard Assessment Procedure) methodology. This model awards a property between 1 and 100 SAP points based on estimated annual energy costs per square metre of floor area. Those points translate directly into seven bands, from Band A (92 to 100 points, most efficient) down to Band G (1 to 20 points, least efficient), with Band E (39 points) serving as the current legal minimum for private rentals and Band C (69 points) targeted for 2030.`,
    sections: [
      { h: 'How the RdSAP 10 Algorithm Scores Your Property', blocks: [
        { t: 'p', text: `Many homeowners assume an EPC measures how much gas or electricity they personally use each month. In reality, an accredited EPC assessment ignores occupant lifestyle entirely and models the physical building fabric and fixed heating plant across five core areas.` },
        { t: 'p', text: `First, the assessor measures your building geometry and exposed heat-loss perimeter. Mid-terrace houses and mid-floor flats naturally score higher than detached homes or top-floor apartments because they share warm party walls or ceilings with neighbouring properties. Second, the algorithm evaluates wall and roof U-values: uninsulated solid brick walls (common in pre-1920 Victorian terraces across Manchester and London) lose heat much faster than insulated cavity walls, while loft insulation depth between 0mm and 270mm+ heavily affects roof heat retention.` },
        { t: 'p', text: `Third, because RdSAP is a fuel-cost index, heating systems running on mains gas with an A-rated condensing combi boiler (or heat pumps paired with solar PV) score significantly higher than older non-condensing boilers or peak-rate electric panel heaters. Fourth, having full heating controls (a programmer, a room thermostat, and thermostatic radiator valves (TRVs)) adds reliable points. Finally, double or triple glazing and 100% fixed low-energy LED lighting complete the calculation.` },
      ] },
      { h: 'Seven Practical Upgrades to Move from Band E or F to Band C', blocks: [
        { t: 'p', text: `If your rental property sits in Band E or F, you rarely need expensive structural building work to gain 10 to 20 SAP points. Start with the quickest, lowest-cost wins first:` },
        { t: 'ol', items: [
          `Switch 100% of light fittings to LED bulbs (£30 to £80): Replacing every remaining halogen spotlight or older bulb typically adds 1 to 3 SAP points immediately.`,
          `Top up loft insulation to at least 270mm (£300 to £550): Taking a loft from under 50mm of worn fibre up to 270mm mineral wool delivers the highest points-per-pound return on houses, often adding 4 to 10 SAP points.`,
          `Fit an 80mm hot water cylinder jacket (£25 to £50): If your home still has a hot water tank without thick factory foam, a British Standard jacket adds 2 to 4 SAP points.`,
          `Install TRVs and a programmable room thermostat (£180 to £350): Moving from basic boiler switches to full thermostatic control usually adds 2 to 5 SAP points.`,
          `Insulate unfilled cavity walls (£600 to £1,500): For 1930s to 1980s cavity-wall homes, cavity fill can boost your score by 6 to 12 SAP points.`,
          `Upgrade an old non-condensing boiler to an A-rated condensing combi (£2,000 to £3,200): Lifting seasonal efficiency from roughly 70% to over 90% on the official Product Characteristics Database often adds 8 to 18 SAP points.`,
          `Keep documentary proof ready (£0): Leaving out FENSA window certificates, cavity wall guarantees, or Building Control sign-off letters for dry-lined walls ensures your assessor records your real insulation rather than applying an "Assumed" penalty, which can save 5 to 15 SAP points.`,
        ] },
      ] },
    ],
    faq: [
      { q: 'Why can a brand-new electric heater still give a flat a lower EPC rating?', a: `It surprises almost every flat owner when they install sleek new electric panel heaters, only to see their EPC score sit in Band D or E. The reason lies in how SAP points are weighted: because standard grid electricity costs roughly three to four times more per kilowatt-hour than mains gas, direct electric heaters carry a much higher modelled running cost. Switching to modern high-heat-retention storage heaters on an off-peak Economy 7 tariff, or installing an air-source heat pump, lowers those modelled fuel bills and lifts the rating significantly.` },
      { q: 'What happens if the loft hatch is painted shut or blocked on the day?', a: `Think of an EPC assessor as an auditor who is only allowed to record what they can physically see or verify with official paperwork. If the loft hatch cannot be opened because boxes are stacked underneath or it is painted shut, the assessor is legally required to enter "Unknown" for loft insulation. The software then assumes the insulation level typical for the decade the house was built, which on a Victorian terrace means zero insulation and a drop of 5 to 10 SAP points. Clearing access before the visit protects your score immediately.` },
      { q: 'If I find my wall insulation guarantee later, can the certificate be updated?', a: `Yes, and it happens often. Homeowners sometimes discover a FENSA window certificate or cavity wall guarantee tucked away in a folder a few days after the survey. When you book with Manchester Certify, simply send that paperwork over within 14 days and we will update the RdSAP model and re-lodge the improved certificate without charging a second call-out fee.` },
    ],
  },
  {
    slug: 'mees-regulations-2030-epc-exemptions-guide',
    label: 'BLOG 3 OF 6 | UK LANDLORD MEES & 2030 COMPLIANCE GUIDE',
    title: 'MEES Regulations, 2030 EPC Band C Rules & Landlord Exemptions Explained',
    seoTitle: 'MEES Regulations & 2030 EPC Band C Rules: UK Landlord Guide',
    excerpt: 'Complete UK landlord guide to Minimum Energy Efficiency Standards (MEES): current Band E rules, upcoming 2030 EPC Band C reforms, and the £3,500 cost cap.',
    image: img('photo-1657700819262-18792be64208'),
    alt: 'Manchester skyline',
    direct: `Under the Minimum Energy Efficiency Standards (MEES) in England and Wales, private landlords cannot legally let or continue to let a domestic or commercial property with an EPC rating below Band E (39 SAP points) unless a valid exemption is registered on the PRS Exemptions Register. The UK Government has also confirmed plans for all privately rented homes in England and Wales to meet a reformed EPC Band C standard by 1 October 2030, backed by a proposed £10,000 maximum investment cap.`,
    sections: [
      { h: 'How UK Landlord MEES Rules Evolved (And What Happens Next in 2030)', blocks: [
        { t: 'p', text: `The rollout of Minimum Energy Efficiency Standards happened in three clear stages. On 1 April 2018, Band E became mandatory for all new residential tenancies and commercial lease renewals. Two years later, on 1 April 2020, the Band E rule was extended to all existing ongoing residential tenancies, making it unlawful to continue letting a Band F or G home without an exemption. On 1 April 2023, the same Band E threshold took effect across all continuing commercial leases, with non-compliance penalties reaching up to £150,000 for commercial landlords.` },
        { t: 'p', text: `Looking ahead to 1 October 2030, the UK Government has confirmed its intention to lift the domestic private rented sector standard to the equivalent of EPC Band C under updated EPC metrics, paired with a proposed £10,000 cost cap per property. Planning energy upgrades early, starting with an accurate landlord EPC assessment, helps portfolio landlords spread improvement costs smoothly before 2030.` },
      ] },
      { h: 'Understanding the £3,500 Domestic Cost Cap & Statutory Exemptions', blocks: [
        { t: 'p', text: `If your rental property currently scores Band F or Band G, you are not expected to spend an unlimited sum to reach Band E. Under current domestic MEES rules, landlords are required to spend up to a maximum of £3,500 (including VAT) on recommended energy improvements. If you install all recommended measures available within £3,500 and a post-works EPC still shows Band F, you can register an "All Improvements Made" exemption. Likewise, if even the single cheapest recommended measure exceeds £3,500 (backed by three written installer quotes), you can register a "High Cost" exemption.` },
        { t: 'p', text: `Other five-year exemptions cover situations where a sitting tenant, freeholder, or planning authority refuses consent in writing, where an independent RICS surveyor confirms an upgrade would devalue the property by more than 5%, or where a qualified engineer certifies that cavity or solid wall insulation would damage the building's fabric.` },
      ] },
    ],
    faq: [
      { q: 'How does the £3,500 cost cap work if a Victorian house cannot easily reach Band E?', a: `Many landlords worry they will be forced to spend £20,000 on solid wall insulation just to lift an old stone cottage from Band F to Band E. Under current domestic MEES rules, you are never asked to spend an unlimited amount. The statutory spending cap is £3,500 including VAT. If you install all the recommended measures that fit within £3,500 and a fresh landlord EPC assessment still shows Band F, or if even the single cheapest recommended measure quotes above £3,500, you can register a five-year exemption on the government PRS Exemptions Register and continue letting lawfully.` },
      { q: 'Do MEES exemptions stay with the property if I sell it to another landlord?', a: `They do not, and this catches buyers out regularly. Every MEES exemption is tied personally to the landlord who registered it rather than to the bricks and mortar. The day a tenanted Band F property completes to a new owner, the old exemption expires. The buyer receives a six-month "New Landlord" grace period to either complete the energy upgrades needed to hit Band E or submit their own evidence and register a fresh exemption in their name.` },
      { q: 'What happens if a landlord lets a Band F or G property without an exemption?', a: `Local housing authorities enforce MEES through civil penalty notices rather than criminal prosecution, and the fines scale with how long the breach continues. Letting a non-compliant home for under three months carries a penalty of up to £2,000, rising to £4,000 once the breach passes three months, alongside up to £1,000 for submitting false exemption details, bringing the total exposure to £5,000 per domestic property.` },
    ],
  },
  {
    slug: 'eicr-codes-c1-c2-c3-fi-explained-landlords',
    label: 'BLOG 4 OF 6 | BS 7671 ELECTRICAL SAFETY & EICR CODES GUIDE',
    title: 'EICR Fault Codes Explained (C1, C2, FI & C3): What Landlords Must Fix Within 28 Days',
    seoTitle: 'EICR Fault Codes C1, C2, FI & C3 Explained: Landlord Guide',
    excerpt: 'Received an Unsatisfactory EICR report? Learn what BS 7671 observation codes C1, C2, FI, and C3 mean, the 28-day landlord repair rule, and how to pass fast.',
    image: img('photo-1621905251189-08b45d6a269e'),
    alt: 'Electrician installing wiring',
    direct: `Every Electrical Installation Condition Report (EICR) carried out to BS 7671 (18th Edition) standards grades electrical defects using four observation codes: C1 (Danger Present), C2 (Potentially Dangerous), FI (Further Investigation Required), and C3 (Improvement Recommended). Any C1, C2, or FI code results in an Unsatisfactory report that UK landlords must rectify within 28 days, whereas C3 observations alone still pass as a Satisfactory EICR.`,
    sections: [
      { h: 'What C1, C2, FI & C3 Mean in Real UK Properties', blocks: [
        { t: 'p', text: `When an NICEIC or NAPIT electrician inspects your property's consumer unit, earthing, sockets, and lighting circuits, each observation carries a specific code:` },
        { t: 'terms', items: [
          { lead: 'Code C1 (Danger Present, Fail):', text: `Indicates an immediate risk of electric shock or fire, such as a cracked socket faceplate exposing live brass terminals, bare live cables in a loft, or a missing blanking plate on a consumer unit allowing finger access to live busbars. The electrician will isolate or make a C1 hazard safe before leaving site, and permanent repair is required within 28 days.` },
          { lead: 'Code C2 (Potentially Dangerous, Fail):', text: `Indicates an urgent safety defect that may become dangerous under fault conditions. Classic examples in Manchester and UK rental properties include missing 30mA RCD protection on socket circuits, absent main protective earth bonding to incoming gas or water pipes, a non-IP-rated light fitting inside Bathroom Zone 1, or low insulation resistance below 1.0 MOhm. Landlords must have C2 faults rectified by a qualified electrician within 28 days.` },
          { lead: 'Code FI (Further Investigation Required, Fail):', text: `Recorded when an anomalous test reading or unidentified circuit breaker indicates a concealed fault that needs deeper tracing without delay within 28 days.` },
          { lead: 'Code C3 (Improvement Recommended, Pass):', text: `Advisory only. It means an aspect of the installation does not match the very latest 18th Edition wiring amendment (such as lacking a Surge Protection Device or having an undamaged plastic consumer unit fitted with working RCDs), but it is safe for continued use and your EICR passes as Satisfactory.` },
        ] },
      ] },
    ],
    faq: [
      { q: 'Do landlords have to pay for a whole second EICR after fixing C2 faults?', a: `Thankfully, no. Many landlords assume that an Unsatisfactory EICR means starting from scratch once repairs are finished. Under the 2020 Electrical Safety Regulations, once an electrician completes the remedial work for your C1, C2, or FI codes within 28 days, they issue an Electrical Installation Certificate (EIC) or Minor Works Certificate confirming the faults are fixed. You simply keep that remedial certificate alongside your original EICR and send both to your tenant and letting agent, and together they form your legal five-year compliance record. Need to book an NICEIC EICR inspection? You can arrange one online in minutes.` },
      { q: 'Does an older plastic fuse board automatically fail an EICR?', a: `This is one of the most common myths in property lettings. Under Electrical Safety First's Best Practice Guide 4, an older plastic consumer unit does not automatically receive a C2 fail code. As long as the plastic enclosure is intact with no signs of heat damage, has working RCD protection, and is not mounted under a wooden staircase or inside a property's sole fire escape route, an inspector will normally record it as a C3 (Improvement Recommended), meaning your EICR passes as Satisfactory.` },
      { q: 'Can a new tenant move in while C2 remedial repairs are still waiting to be done?', a: `No. While existing tenancies have a 28-day window to complete repairs, the regulations require electrical safety standards to be met before a new tenant occupies the property. Any C1, C2, or FI observations must be fully rectified and signed off prior to the move-in date.` },
    ],
  },
  {
    slug: 'rics-floor-plans-property-sales-hmo-licensing',
    label: 'BLOG 5 OF 6 | RICS FLOOR PLANS, HMO LICENSING & LEASE PLANS',
    title: 'Why Every Property Listing, HMO Application & Lease Needs a RICS-Standard Floor Plan',
    seoTitle: 'RICS Floor Plans Guide: Sales, HMO Licensing & Lease Plans',
    excerpt: 'Discover why RICS-measured floor plans boost Rightmove enquiries by 30%, plus exact floor plan rules for Council HMO licences and HM Land Registry leases.',
    image: img('photo-1608303588026-884930af2559'),
    alt: 'Architectural blueprints on a desk',
    direct: `A RICS-standard floor plan is a laser-measured architectural scale drawing prepared under RICS Property Measurement (2nd Edition) rules showing room dimensions, spatial flow, and total Gross Internal Area (GIA) in square metres and square feet. Beyond increasing Rightmove and Zoopla enquiries by up to 30%, compliant metric plans are mandatory for local council HMO licences and HM Land Registry lease registrations.`,
    sections: [
      { h: 'Choosing the Right Floor Plan Format for Your Property', blocks: [
        { t: 'p', text: `Not every floor plan serves the same purpose. Understanding the four UK formats ensures you order the exact specification required by your estate agent, council licensing officer, or conveyancing solicitor:` },
        { t: 'ol', items: [
          `2D Marketing Floor Plans: Used by home sellers, landlords, and estate agents across Rightmove, Zoopla, and OnTheMarket. They display clear room labels, lengths and widths in both metres and feet, window and door swings, staircases, kitchen and bathroom fixtures, a compass north point, and total Gross Internal Area (GIA).`,
          `3D Furnished Floor Plans: Ideal for new-build developments, off-plan sales, and corporate lettings, turning the laser survey into a three-dimensional isometric layout complete with furniture and flooring textures so out-of-area buyers can immediately visualise room proportions.`,
          `HMO Council Licensing Floor Plans: Required under the Housing Act 2004 when applying for or renewing a Mandatory or Additional HMO Licence in Manchester, Salford, London, and across the UK. They plot exact bedroom floor areas in square metres (verifying statutory 6.51 m2 single and 10.22 m2 double minimums), ceiling heights, FD30s fire doors, interlinked smoke and heat alarms, emergency lighting, and fire escape routes.`,
          `HM Land Registry Lease Plans: Drawn at exact 1:100 or 1:200 metric scale alongside a 1:1250 Ordnance Survey location map, metric scale bar, north arrow, and official red and blue demise edging in strict compliance with HM Land Registry Practice Guide 40 (Supplement 2).`,
        ] },
      ] },
    ],
    faq: [
      { q: 'Can I sketch my own floor plan for a council HMO licence application?', a: `Landlords occasionally submit neat hand-drawn sketches with their HMO licence renewal, only to have the council reject the application weeks later. Local authorities such as Manchester City Council, Salford, and London boroughs expect scaled metric drawings showing exact usable floor areas in square metres, ceiling heights, fire door ratings, emergency lighting, and interlinked detector positions. Ordering a laser-measured plan from our RICS floor plan service avoids costly licensing delays.` },
      { q: 'Why do HM Land Registry lease plans get rejected during conveyancing?', a: `Conveyancing delays around lease plans almost always come down to three small omissions: forgetting to attach a 1:1250 Ordnance Survey location plan, leaving off the metric scale bar or north arrow, or printing the PDF with "shrink to fit page" switched on so the 1:100 scale becomes slightly inaccurate. Having a surveyor produce a Practice Guide 40 compliant drawing eliminates those rejections altogether.` },
      { q: 'Why does booking an EPC and Floor Plan together make so much sense?', a: `Under National Trading Standards Material Information guidance, property adverts must display accurate square footage. When you combine your EPC assessment and 2D floor plan in one 45-minute visit, one surveyor measures everything at once, saving you money and ensuring the floor area on your Rightmove advert matches your official GOV.UK EPC certificate.` },
    ],
  },
  {
    slug: 'part-l-air-tightness-testing-blower-door-guide',
    label: 'BLOG 6 OF 6 | APPROVED DOCUMENT L & BLOWER DOOR AIR TESTING',
    title: 'Part L Air Tightness Testing Explained: How to Pass Your Blower Door Test First Time',
    seoTitle: 'Part L Air Tightness Testing Guide: Pass Your Air Test 1st Time',
    excerpt: 'Complete developer and self-build guide to Part L air tightness testing (blower door tests at 50Pa): Approved Document L limits and pre-test site checklist.',
    image: img('photo-1560448204-e02f11c3d0e2'),
    alt: 'New build residential house',
    direct: `Part L Air Tightness Testing (blower door or air permeability testing) measures uncontrolled air leakage through a building's external envelope at 50 Pascals (m3/(h.m2) at 50Pa). Under updated Building Regulations Approved Document L in England, 100% of new-build dwellings must be physically pressure-tested and achieve 8.0 m3/(h.m2) at 50Pa or lower (or the tighter Design Air Permeability target in the SAP calculation) before Building Control sign-off.`,
    sections: [
      { h: 'How the Blower Door Test & Pre-Test Site Checklist Work', blocks: [
        { t: 'p', text: `Before our ATTMA-compliant engineer arrives on-site to carry out your Part L air tightness test, we calculate the exact internal envelope area (m2) from your scaled architectural drawings and check your SAP 10.2 Design Air Permeability target (typically 3.0 to 5.0 m3/(h.m2) at 50Pa for standard ventilation, or 1.5 to 3.0 where MVHR heat recovery is installed).` },
        { t: 'p', text: `To pass smoothly on the first visit, your site manager should verify eight readiness essentials before the blower door fan is installed in the front doorway: all external windows and doors must be glazed, adjusted, and perimeter mastic-sealed; skirting boards along dot-and-dab plasterboard external walls should have a continuous bead of mastic top and bottom; boiler flues, soil vent pipes, and utility waste pipes must be foam- and mastic-sealed; all sink, bath, shower, and WC waste traps must be connected and filled with water; the loft hatch must have continuous draught-stripping and catch latches; cable entries into the consumer unit and external-wall socket backboxes must be grommeted and sealed; internal doors must be hung so they can be wedged open; and trickle vents, extract fans, and MVHR terminals must be installed (our engineer temporarily seals intentional ventilation per ATTMA TS L1/L2 rules).` },
      ] },
    ],
    faq: [
      { q: 'What actually happens if a new-build house fails its air test on the day?', a: `Failing an initial reading by half a point is far more common than most self-builders realise, and it rarely means ripping out plasterboard. When you book a Part L air tightness test with our ATTMA-compliant engineers, we hold the building under gentle negative pressure and walk through the rooms with smoke pencils and a thermal camera. Within minutes you can see exactly where cold air is sneaking in, often behind an un-masticed utility pipe, a gap under a patio door threshold, or an unsealed loft hatch. If your site carpenter or mastic person is on-site to seal those spots during our visit, we re-run the blower door test immediately so you pass the same day.` },
      { q: 'Why do dry water traps under sinks and baths cause unexpected failures?', a: `It is easily the simplest mistake on a building site. A newly fitted shower or utility sink trap without water inside is essentially a 40mm open pipe leading straight to the outside drainage system. Under a 50-Pascal pressure test, air whistles through every dry trap in the house. Pouring a jug of water into every basin, bath, shower, and floor gully ten minutes before the engineer arrives prevents an avoidable failure.` },
      { q: 'How quickly does Building Control get the official air test certificate?', a: `As soon as the blower door fan finishes its depressurisation and pressurisation sequence, our engineer gives you the exact permeability figure verbally on-site. Your official signed Part L Air Tightness Certificate is then emailed in PDF format within 24 hours, ready to forward to your SAP assessor and Building Control officer.` },
    ],
  },
];

function BlogImage({ src, alt, className }) {
  return (
    <img
      src={src}
      alt={alt}
      className={className}
      loading="lazy"
      onError={(e) => {
        if (e.currentTarget.src !== FALLBACK_IMG) e.currentTarget.src = FALLBACK_IMG;
      }}
    />
  );
}

export default function BlogPage() {
  const [mounted, setMounted] = useState(false);
  const [activeSlug, setActiveSlug] = useState(null);

  useEffect(() => {
    setMounted(true);
    const sync = () => {
      const h = window.location.hash.replace('#', '');
      setActiveSlug(blogs.some((b) => b.slug === h) ? h : null);
    };
    sync();
    window.addEventListener('hashchange', sync);
    return () => window.removeEventListener('hashchange', sync);
  }, []);

  const active = blogs.find((b) => b.slug === activeSlug) || null;

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'auto' });
    document.title = active ? active.seoTitle : 'Blog | Manchester Certify';
  }, [activeSlug]);

  const openBlog = (slug) => { window.location.hash = slug; };
  const closeBlog = () => {
    history.pushState('', document.title, window.location.pathname + window.location.search);
    setActiveSlug(null);
  };

  return (
    <>
      <Navbar />
      <main>
        {!active ? (
          <>
            {/* HERO */}
            <section className="relative bg-navy pt-32 pb-24 overflow-hidden">
              <div className="absolute inset-0 z-0">
                <BlogImage src={img('photo-1657700819262-18792be64208', 2600)} alt="Manchester skyline" className="w-full h-full object-cover" />
                <div className="absolute inset-0 bg-navy/70" />
                <div className="absolute inset-0 bg-gradient-to-t from-navy via-navy/10 to-transparent" />
              </div>
              <div className="relative z-10 max-w-content mx-auto px-6 text-center">
                <p className={`text-gold text-sm font-bold tracking-[0.3em] mb-5 transition-all duration-700 ${mounted ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-4'}`}>
                  OUR BLOG
                </p>
                <h1 className={`font-sans text-4xl sm:text-5xl lg:text-[3.6rem] font-extrabold text-white leading-tight transition-all duration-700 delay-100 ${mounted ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-6'}`}>
                  Property Compliance <span className="text-gold">Guides</span>
                </h1>
              </div>
            </section>

            {/* BLOG GRID */}
            <section className="bg-white py-24">
              <div className="max-w-content mx-auto px-6 grid sm:grid-cols-2 lg:grid-cols-3 gap-8">
                {blogs.map((b) => (
                  <button
                    key={b.slug}
                    onClick={() => openBlog(b.slug)}
                    className="group text-left border border-navy/10 rounded-2xl overflow-hidden hover:border-gold/50 hover:shadow-xl transition-all duration-300 flex flex-col bg-white"
                  >
                    <div className="h-52 overflow-hidden">
                      <BlogImage src={img(b.image.split('unsplash.com/')[1].split('?')[0], 1000)} alt={b.alt} className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" />
                    </div>
                    <div className="p-7 flex flex-col flex-1">
                      <p className="text-gold-dark text-[11px] font-bold tracking-widest mb-3">{b.label}</p>
                      <h3 className="text-navy font-bold text-lg leading-snug mb-3">{b.title}</h3>
                      <p className="text-navy/60 text-sm leading-relaxed mb-6">{b.excerpt}</p>
                      <span className="mt-auto inline-flex items-center gap-1.5 text-navy font-bold text-sm group-hover:gap-3 transition-all duration-300">
                        READ ARTICLE <ArrowRight size={16} />
                      </span>
                    </div>
                  </button>
                ))}
              </div>
            </section>
          </>
        ) : (
          <>
            {/* ARTICLE HERO */}
            <section className="relative bg-navy pt-32 pb-20 overflow-hidden">
              <div className="absolute inset-0 z-0">
                <BlogImage src={active.image} alt={active.alt} className="w-full h-full object-cover" />
                <div className="absolute inset-0 bg-navy/75" />
                <div className="absolute inset-0 bg-gradient-to-t from-navy via-navy/10 to-transparent" />
              </div>
              <div className="relative z-10 max-w-content mx-auto px-6 max-w-4xl">
                <button onClick={closeBlog} className="inline-flex items-center gap-2 text-white/80 hover:text-gold text-sm font-bold tracking-wide mb-8 transition-colors duration-300">
                  <ArrowLeft size={16} /> ALL BLOGS
                </button>
                <p className="text-gold text-xs sm:text-sm font-bold tracking-[0.25em] mb-5">{active.label}</p>
                <h1 className="font-sans text-3xl sm:text-4xl lg:text-5xl font-extrabold text-white leading-tight">
                  {active.title}
                </h1>
              </div>
            </section>

            {/* ARTICLE BODY */}
            <article className="bg-white py-20">
              <div className="max-w-content mx-auto px-6 max-w-3xl">
                <div className="border-l-4 border-gold bg-gold/[0.06] rounded-r-xl p-6 mb-12">
                  <p className="text-gold-dark text-xs font-bold tracking-[0.25em] mb-3">DIRECT ANSWER</p>
                  <p className="text-navy/80 leading-relaxed">{active.direct}</p>
                </div>

                {active.sections.map((s) => (
                  <div key={s.h} className="mb-12">
                    <h2 className="font-sans text-2xl sm:text-3xl font-extrabold text-navy leading-tight mb-6">{s.h}</h2>
                    {s.blocks.map((blk, i) => {
                      if (blk.t === 'p') {
                        return <p key={i} className="text-navy/70 leading-relaxed mb-5">{blk.text}</p>;
                      }
                      if (blk.t === 'ol') {
                        return (
                          <ol key={i} className="space-y-4 mb-5">
                            {blk.items.map((it, n) => {
                              const idx = it.indexOf(': ');
                              return (
                                <li key={n} className="flex gap-4">
                                  <span className="shrink-0 w-8 h-8 rounded-full bg-navy text-gold font-extrabold text-sm flex items-center justify-center mt-0.5">{n + 1}</span>
                                  <p className="text-navy/70 leading-relaxed">
                                    <strong className="text-navy">{it.slice(0, idx + 1)}</strong> {it.slice(idx + 2)}
                                  </p>
                                </li>
                              );
                            })}
                          </ol>
                        );
                      }
                      return (
                        <div key={i} className="space-y-4 mb-5">
                          {blk.items.map((it) => (
                            <div key={it.lead} className="border border-navy/10 rounded-xl p-6">
                              <p className="text-navy/70 leading-relaxed">
                                <strong className="text-navy">{it.lead}</strong> {it.text}
                              </p>
                            </div>
                          ))}
                        </div>
                      );
                    })}
                  </div>
                ))}

                <div className="border-t border-navy/10 pt-12">
                  <h2 className="font-sans text-2xl sm:text-3xl font-extrabold text-navy leading-tight mb-8">
                    Common Questions Answered Like a Practical Guide
                  </h2>
                  <div className="space-y-8">
                    {active.faq.map((f) => (
                      <div key={f.q}>
                        <h3 className="text-navy font-bold text-lg mb-3">{f.q}</h3>
                        <p className="text-navy/70 leading-relaxed">{f.a}</p>
                      </div>
                    ))}
                  </div>
                </div>

                <div className="mt-14">
                  <button onClick={closeBlog} className="inline-flex items-center gap-2 bg-navy text-white font-bold text-sm tracking-wide px-7 py-3.5 rounded hover:bg-navy-light transition-colors duration-200">
                    <ArrowLeft size={16} /> BACK TO ALL BLOGS
                  </button>
                </div>
              </div>
            </article>

            {/* MORE BLOGS */}
            <section className="bg-navy-dark py-20">
              <div className="max-w-content mx-auto px-6">
                <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
                  {blogs.filter((b) => b.slug !== active.slug).slice(0, 3).map((b) => (
                    <button key={b.slug} onClick={() => openBlog(b.slug)} className="text-left bg-white/[0.03] border border-white/10 rounded-xl p-6 hover:border-gold/50 transition-colors duration-300">
                      <p className="text-gold text-[11px] font-bold tracking-widest mb-2">{b.label}</p>
                      <h3 className="text-white font-bold leading-snug">{b.title}</h3>
                    </button>
                  ))}
                </div>
              </div>
            </section>
          </>
        )}

        {/* CTA BANNER */}
        <section className="bg-navy py-20">
          <div className="max-w-content mx-auto px-6 text-center">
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