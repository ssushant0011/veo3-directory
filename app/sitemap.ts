import { MetadataRoute } from 'next'
import { siteConfig } from '@/config/site'
export default function sitemap(): MetadataRoute.Sitemap {
  const baseUrl = siteConfig.url
  
  // 基础路由
  const routes = [
    '',
    '/terms',
    '/privacy',
    '/copyright',
  ].map((route) => ({
    url: `${baseUrl}${route}`,
    lastModified: new Date(),
    changeFrequency: 'daily' as const,
    priority: route === '' ? 1 : 0.8,
  }))

  return routes
} 