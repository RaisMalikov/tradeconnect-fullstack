import type { MetadataRoute } from 'next';

export default function sitemap(): MetadataRoute.Sitemap {
  const baseUrl = 'https://www.tradieconnects.co.nz';
  const now = new Date();

  return [
    { url: baseUrl, lastModified: now, changeFrequency: 'daily', priority: 1 },
    { url: `${baseUrl}/jobs`, lastModified: now, changeFrequency: 'hourly', priority: 0.9 },
    { url: `${baseUrl}/directory`, lastModified: now, changeFrequency: 'daily', priority: 0.8 },
    { url: `${baseUrl}/post-job`, lastModified: now, changeFrequency: 'monthly', priority: 0.7 },
  ];
}
