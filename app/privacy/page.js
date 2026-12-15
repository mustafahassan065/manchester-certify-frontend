import LegalLayout from '@/components/LegalLayout';

export const metadata = {
  title: 'Privacy Policy | Manchester Certify',
  description:
    'How Manchester Certify collects, uses and protects your personal data under UK GDPR and the Data Protection Act 2018.',
  alternates: { canonical: 'https://manchestercertify.co.uk/privacy' },
};

const sections = [
  {
    id: 'who',
    title: 'Who we are',
    blocks: [
      'Manchester Certify is the data controller for personal data collected through manchestercertify.co.uk and when you contact or book with us. Our address is 17 Bromwich Street, Bolton, BL2 1JF. You can contact us at info@manchestercertify.co.uk or on +44 7501 809817.',
      'This policy explains what personal data we collect, why we use it, who we share it with and your rights under the UK GDPR and the Data Protection Act 2018.',
    ],
  },
  {
    id: 'collect',
    title: 'What data we collect',
    blocks: [
      'Depending on how you use our services, we may collect:',
      { list: [
        'Identity and contact details: name, email address, phone number and postal address',
        'Property details: address, postcode, property type, size, access instructions and, where relevant, tenant or agent contact details you give us',
        'Booking and payment information: services booked, appointment dates, and payment status (we do not store full card numbers)',
        'Inspection data: measurements, photographs, test results and the certificates and reports we produce',
        'Communications: messages, emails, call notes and form submissions',
        'Assessor applications: qualifications, accreditation and registration details, insurance information and work history',
        'Technical data: IP address, browser type, device information and pages visited, collected through cookies and similar technologies',
      ] },
    ],
  },
  {
    id: 'how',
    title: 'How we collect it',
    blocks: [
      'We collect data directly from you when you fill in a form, book an appointment, call or email us or apply to join our assessor network. We also receive data from estate and letting agents, landlords, solicitors or developers who book on your behalf, and automatically through our website.',
    ],
  },
  {
    id: 'use',
    title: 'How we use your data and our lawful bases',
    blocks: [
      'We only use personal data where the law allows. The main purposes and lawful bases are:',
      { list: [
        'To provide the services you book, arrange appointments and deliver reports (contract)',
        'To lodge certificates on official registers and meet scheme and legal requirements (legal obligation)',
        'To respond to enquiries and provide quotes (contract or our legitimate interests)',
        'To take payment, prevent fraud and keep business records (contract, legal obligation and legitimate interests)',
        'To improve our website, services and security (legitimate interests, or consent for non-essential cookies)',
        'To send service updates, and marketing where you have agreed or where the law allows (consent or legitimate interests)',
        'To assess and manage assessor applications and work allocation (contract and legitimate interests)',
      ] },
    ],
  },
  {
    id: 'marketing',
    title: 'Marketing',
    blocks: [
      'We will only send you marketing emails or messages if you have asked us to, or where we are permitted to under the Privacy and Electronic Communications Regulations. You can opt out at any time using the link in a message or by contacting us. We do not sell your data.',
    ],
  },
  {
    id: 'share',
    title: 'Who we share your data with',
    blocks: [
      'We share personal data only where necessary and with appropriate safeguards. Recipients may include:',
      { list: [
        'The assessors, electricians, surveyors and engineers carrying out your appointment',
        'Official registers and accreditation schemes where certificates are lodged (for example the national EPC register)',
        'Payment providers that process your payments',
        'IT, hosting, email, analytics and customer support providers that act on our instructions',
        'Professional advisers, insurers and auditors',
        'Regulators, law enforcement and courts where we are legally required to disclose information',
      ] },
      'Some certificate details, such as the property address and rating of an EPC, are published on public registers as required by law.',
    ],
  },
  {
    id: 'transfers',
    title: 'International transfers',
    blocks: [
      'Some of our service providers may process data outside the UK. Where this happens we make sure an appropriate safeguard is in place, such as a UK adequacy decision, the UK International Data Transfer Agreement or Addendum, or equivalent protections.',
    ],
  },
  {
    id: 'retention',
    title: 'How long we keep your data',
    blocks: [
      'We keep personal data only for as long as needed for the purposes above. As a guide, we keep booking and inspection records and reports for as long as the certificate or report remains relevant and for a reasonable period afterwards to deal with queries, complaints or claims, and financial records for the period required by tax and company law. Enquiries that do not lead to a booking are kept for a shorter period. When data is no longer needed we delete or anonymise it.',
    ],
  },
  {
    id: 'security',
    title: 'How we protect your data',
    blocks: [
      'We use appropriate technical and organisational measures to protect personal data, including secure connections, access controls and limiting access to people who need it. No online system is completely secure, so please take care when sending information to us. If we become aware of a breach that affects your rights, we will notify you and the Information Commissioner\'s Office where required.',
    ],
  },
  {
    id: 'rights',
    title: 'Your rights',
    blocks: [
      'Under UK data protection law you have the right to:',
      { list: [
        'Be informed about how we use your data',
        'Access a copy of your personal data',
        'Have inaccurate data corrected',
        'Have your data erased in certain circumstances',
        'Restrict or object to our use of your data',
        'Receive your data in a portable format where it applies',
        'Withdraw consent at any time where we rely on it',
        'Object to direct marketing',
      ] },
      'To exercise a right, email info@manchestercertify.co.uk. We may need to verify your identity and will normally reply within one month. You also have the right to complain to the Information Commissioner\'s Office (ico.org.uk, 0303 123 1113). We would appreciate the chance to put things right first.',
    ],
  },
  {
    id: 'children',
    title: 'Children',
    blocks: [
      'Our services are not directed at children and we do not knowingly collect data from anyone under 18.',
    ],
  },
  {
    id: 'cookies',
    title: 'Cookies',
    blocks: [
      'Our website uses cookies and similar technologies. You can find out which ones we use and how to control them in our Cookie Policy.',
    ],
  },
  {
    id: 'changes',
    title: 'Changes to this policy',
    blocks: [
      'We may update this policy from time to time. The latest version will always be on this page, with the date it was last updated shown at the top.',
    ],
  },
];

export default function PrivacyPage() {
  return (
    <LegalLayout
      eyebrow="LEGAL"
      title="Privacy Policy"
      intro="How Manchester Certify collects, uses and protects your personal data, and the rights you have over it."
      updated="15 December 2026"
      sections={sections}
    />
  );
}
