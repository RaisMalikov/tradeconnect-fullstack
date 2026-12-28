import type { MetadataRoute } from 'next';

export default function robots(): MetadataRoute.Robots {
  return {
    rules: {
      userAgent: '*',
      allow: '/',
      disallow: ['/admin', '/dashboard', '/profile', '/login', '/reset-password'],
    },
    sitemap: 'https://www.tradieconnects.co.nz/sitemap.xml',
  };
}
