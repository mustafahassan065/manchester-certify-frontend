import LegalLayout from '@/components/LegalLayout';

export const metadata = {
  title: 'Cookie Policy | Manchester Certify',
  description:
    'What cookies and similar technologies manchestercertify.co.uk uses, why we use them and how you can control them.',
  alternates: { canonical: 'https://manchestercertify.co.uk/cookies' },
};

const sections = [
  {
    id: 'what',
    title: 'What are cookies?',
    blocks: [
      'Cookies are small text files placed on your device when you visit a website. They help the site work, remember your preferences and, where you allow it, understand how the site is used. Similar technologies such as local storage and pixels work in the same way and are covered by this policy.',
    ],
  },
  {
    id: 'types',
    title: 'The types of cookies we use',
    blocks: [
      { list: [
        'Strictly necessary: needed for the website to work, for example to keep forms working, remember your session or protect against fraud. These do not need your consent.',
        'Preference: remember choices you make, such as cookie settings, so you do not need to repeat them.',
        'Analytics and performance: help us understand which pages are visited and how the site performs so we can improve it. We only use these with your consent.',
        'Marketing: used to measure or personalise advertising. We only use these with your consent.',
      ] },
    ],
  },
  {
    id: 'consent',
    title: 'Your consent',
    blocks: [
      'Under UK law, we ask for your consent before setting cookies that are not strictly necessary. You can accept or decline these when you first visit and change your mind at any time. Declining non-essential cookies will not stop you using the website or booking our services.',
    ],
  },
  {
    id: 'third',
    title: 'Third-party cookies',
    blocks: [
      'Some features may load content from third parties, such as an embedded map on our contact section or analytics and payment tools. These providers may set their own cookies, which are governed by their own policies. We do not control them.',
    ],
  },
  {
    id: 'control',
    title: 'How to control cookies',
    blocks: [
      'You can manage cookies through our cookie settings (where available) and through your browser. Most browsers let you view, block or delete cookies. Settings differ by browser, so check the help section of the browser you use, such as Chrome, Safari, Firefox or Edge.',
      'Blocking all cookies may affect how parts of the website work. To opt out of Google Analytics specifically, you can use Google\'s browser add-on if we use that service.',
    ],
  },
  {
    id: 'data',
    title: 'Personal data',
    blocks: [
      'Where cookies collect personal data, we handle it in line with our Privacy Policy, which explains your rights and how to contact us.',
    ],
  },
  {
    id: 'changes',
    title: 'Changes to this policy',
    blocks: [
      'We may update this Cookie Policy when we change the cookies we use or when the law changes. The latest version will always be on this page.',
    ],
  },
];

export default function CookiesPage() {
  return (
    <LegalLayout
      eyebrow="LEGAL"
      title="Cookie Policy"
      intro="What cookies we use on manchestercertify.co.uk, why we use them and how you can control them."
      updated="15 December 2026"
      sections={sections}
    />
  );
}
