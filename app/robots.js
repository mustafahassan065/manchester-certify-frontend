// app/robots.js  ->  served at https://manchestercertify.co.uk/robots.txt
export default function robots() {
  return {
    rules: [
      {
        userAgent: '*',
        allow: '/',
        disallow: ['/admin', '/assessor/login', '/api/'],
      },
    ],
    sitemap: 'https://manchestercertify.co.uk/sitemap.xml',
    host: 'https://manchestercertify.co.uk',
  };
}
