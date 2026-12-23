import type { MetadataRoute } from 'next';
import { SITE_URL } from './blog/constants';

export default function robots(): MetadataRoute.Robots {
  return {
    rules: { userAgent: '*', allow: '/' },
    ...(SITE_URL ? { sitemap: `${SITE_URL}/blog/sitemap.xml` } : {}),
  };
}
