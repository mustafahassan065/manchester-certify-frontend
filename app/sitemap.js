// app/sitemap.js  ->  served at https://manchestercertify.co.uk/sitemap.xml
const BASE_URL = 'https://manchestercertify.co.uk';

// Public, indexable pages only. Admin, assessor login and API routes are excluded.
const routes = [
  { path: '/', priority: 1.0, changeFrequency: 'weekly' },

  // Core services (highest commercial value)
  { path: '/services', priority: 0.9, changeFrequency: 'monthly' },
  { path: '/services/epc', priority: 0.9, changeFrequency: 'monthly' },
  { path: '/services/eicr', priority: 0.9, changeFrequency: 'monthly' },
  { path: '/services/floor-plans', priority: 0.9, changeFrequency: 'monthly' },
  { path: '/services/compliance', priority: 0.9, changeFrequency: 'monthly' },

  // Conversion pages
  { path: '/booking', priority: 0.8, changeFrequency: 'monthly' },
  { path: '/pricing', priority: 0.8, changeFrequency: 'monthly' },

  // Trust and information
  { path: '/how-it-works', priority: 0.7, changeFrequency: 'monthly' },
  { path: '/about', priority: 0.7, changeFrequency: 'monthly' },
  { path: '/blog', priority: 0.7, changeFrequency: 'weekly' },
  { path: '/assessor/apply', priority: 0.5, changeFrequency: 'monthly' },

  // Add these once the pages exist (they are linked from the site):
  // { path: '/contact', priority: 0.7, changeFrequency: 'monthly' },
  // { path: '/quote', priority: 0.8, changeFrequency: 'monthly' },

  // Legal
  { path: '/terms', priority: 0.3, changeFrequency: 'yearly' },
  { path: '/privacy', priority: 0.3, changeFrequency: 'yearly' },
  { path: '/cookies', priority: 0.3, changeFrequency: 'yearly' },
];

export default function sitemap() {
  const lastModified = new Date();
  return routes.map(({ path, priority, changeFrequency }) => ({
    url: `${BASE_URL}${path}`,
    lastModified,
    changeFrequency,
    priority,
  }));
}
