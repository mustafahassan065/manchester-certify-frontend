import LegalLayout from '@/components/LegalLayout';

export const metadata = {
  title: 'Terms & Conditions | Manchester Certify',
  description:
    'Terms and conditions for booking EPC, EICR, floor plan and Part L air testing services with Manchester Certify, Bolton, UK.',
  alternates: { canonical: 'https://manchestercertify.co.uk/terms' },
};

const sections = [
  {
    id: 'about',
    title: 'About these terms',
    blocks: [
      'These terms and conditions apply to all services booked through manchestercertify.co.uk, by phone, by email or through our team ("Manchester Certify", "we", "us"). Our address is 17 Bromwich Street, Bolton, BL2 1JF.',
      'By placing a booking or using our website you agree to these terms. If you do not agree, please do not use our services. Please also read our Privacy Policy and Cookie Policy.',
    ],
  },
  {
    id: 'services',
    title: 'Our services',
    blocks: [
      'We arrange and deliver property compliance and certification services, including:',
      { list: [
        'Energy Performance Certificates (EPC), domestic and non-domestic',
        'Electrical Installation Condition Reports (EICR)',
        'Floor plans, including 2D, 3D, HMO licensing and Land Registry lease plans',
        'Part L air leakage testing and related compliance bundles',
      ] },
      'Services are carried out by qualified, accredited assessors, electricians, surveyors and engineers working to the relevant scheme rules and industry standards. Descriptions on our website are for general guidance and do not replace the specific scope confirmed at booking.',
    ],
  },
  {
    id: 'booking',
    title: 'Bookings and contract formation',
    blocks: [
      'A booking request is an offer from you to buy our services. A contract is formed when we confirm your appointment by email, message or phone. We may decline a booking, for example if the property is outside our coverage area or the information supplied is incomplete.',
      'You must give us accurate information, including the property address, property type, number of bedrooms or floor area, and any known access issues. Prices are calculated from this information, so we may need to adjust the fee if it turns out to be incorrect. We will tell you before any change takes effect.',
    ],
  },
  {
    id: 'prices',
    title: 'Prices and payment',
    blocks: [
      'The price shown to you before you confirm a booking is the price you pay for the service described. We do not add booking or administration fees. Prices may vary by location, property type, size and turnaround.',
      'Payment is taken in the way shown at booking. Payments are handled by third-party payment providers and we do not store your full card details. Prices may change at any time, but any change will not affect a booking we have already confirmed.',
    ],
  },
  {
    id: 'access',
    title: 'Access and your responsibilities',
    blocks: [
      'You must make sure our specialist can safely access the whole property, including every room, the loft, the consumer unit and any outbuildings that form part of the service. If you are not the owner, you are responsible for obtaining the owner\'s or tenant\'s permission and for giving tenants proper notice.',
      'For EICR inspections, you accept that the power will be switched off for short periods. Please make sure sensitive equipment is shut down safely. For Part L air testing, the building must be at the stage described in our preparation guidance.',
      'If our specialist cannot complete the service because of lack of access, an unsafe environment or unprepared premises, we may need to rebook and a further charge may apply.',
    ],
  },
  {
    id: 'changes',
    title: 'Changes and cancellations',
    blocks: [
      'If you need to change or cancel an appointment, please contact us as early as possible by phone or email. Where a specialist has already been dispatched or has attended the property, reasonable charges may apply to cover the time and travel involved.',
      'We may need to reschedule due to illness, severe weather, safety concerns or other circumstances beyond our control. If we do, we will offer you a new appointment or a refund of any amount you have paid for work that has not been carried out.',
      'If you are a consumer who booked online or by phone, you may have a statutory right to cancel within 14 days. Where you ask us to start the service within that period, you must pay for the service provided up to the point you cancel.',
    ],
  },
  {
    id: 'reports',
    title: 'Certificates and reports',
    blocks: [
      'Reports are normally delivered digitally within 24 to 48 hours of the visit, subject to circumstances and the service booked. EPCs are lodged on the national register. Delivery times are estimates, not guarantees.',
      'Our certificates reflect the condition of the property and the evidence available on the date of inspection. They are not a guarantee of future condition. An EICR result of Unsatisfactory, or an EPC rating, is the professional finding of the assessor, and we cannot change a result to suit a particular outcome.',
      'If you find boiler, insulation or similar paperwork after an EPC visit, send us verifiable documentary evidence within 14 days of the certificate being issued and we will review and, where appropriate, update and re-lodge the certificate free of charge.',
    ],
  },
  {
    id: 'legal-duties',
    title: 'Your legal duties as owner or landlord',
    blocks: [
      'You remain responsible for complying with the law that applies to your property, including requirements to hold valid certificates, to provide copies to tenants or buyers, and to carry out any remedial work identified. Our services help you meet these duties but do not remove them.',
      'Information on our website is general and may change as legislation changes. It is not legal advice. If you are unsure about your obligations, you should take independent professional advice.',
    ],
  },
  {
    id: 'remedial',
    title: 'Remedial work',
    blocks: [
      'Where an inspection identifies faults or recommendations, we can arrange remedial work as a separate service if you ask us to. Unless agreed in writing, remedial work is not included in the price of an inspection or test.',
    ],
  },
  {
    id: 'liability',
    title: 'Our liability',
    blocks: [
      'Nothing in these terms limits or excludes our liability for death or personal injury caused by our negligence, for fraud or fraudulent misrepresentation, or for anything else that cannot be limited or excluded by law. If you are a consumer, your statutory rights are not affected.',
      'Subject to the above, we are not liable for loss that was not reasonably foreseeable, for business losses such as loss of profit, rent or opportunity, or for loss caused by inaccurate information you provided or by access being denied. Our total liability for any single booking is limited to the amount you paid for that booking, except where the law requires otherwise.',
      'We carry insurance appropriate to the services we provide.',
    ],
  },
  {
    id: 'website',
    title: 'Using our website',
    blocks: [
      'You may use our website for lawful purposes only. You must not attempt to interfere with its operation, gain unauthorised access, copy or scrape it at scale, or use it to send harmful or misleading material.',
      'All content on the website, including text, logos, graphics and design, belongs to us or our licensors. You may view and print it for your own personal or internal business use, but you may not reproduce it for other purposes without our written permission.',
      'We aim to keep the website accurate and available but do not guarantee that it will always be error-free or uninterrupted. Links to third-party websites are provided for convenience and we are not responsible for their content.',
    ],
  },
  {
    id: 'complaints',
    title: 'Complaints',
    blocks: [
      'If you are not happy with any aspect of our service, please tell us by email or phone as soon as possible so we can put it right. We will acknowledge your complaint promptly and aim to resolve it fairly and quickly.',
    ],
  },
  {
    id: 'law',
    title: 'Changes, governing law and disputes',
    blocks: [
      'We may update these terms from time to time. The version in force when you book is the version that applies to that booking.',
      'These terms and any dispute connected with them are governed by the law of England and Wales, and the courts of England and Wales have jurisdiction, although if you live in Scotland or Northern Ireland you may also bring proceedings in your local courts.',
    ],
  },
];

export default function TermsPage() {
  return (
    <LegalLayout
      eyebrow="LEGAL"
      title="Terms & Conditions"
      intro="The terms that apply when you book EPC, EICR, floor plan and air testing services with Manchester Certify."
      updated="15 December 2026"
      sections={sections}
    />
  );
}
