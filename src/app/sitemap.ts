import type { MetadataRoute } from 'next'
import { SITE } from '@/site'

export default function sitemap(): MetadataRoute.Sitemap {
  return ['', '/privacy', '/terms', '/feedback'].map((path) => ({ url: SITE + path }))
}
