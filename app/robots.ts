export default function robots() {
  return {
    rules: {
      userAgent: '*',
      allow: '/',
      disallow: ['/checkout', '/order-success'],
    },
    sitemap: 'https://fasel.eg/sitemap.xml',
  };
}
