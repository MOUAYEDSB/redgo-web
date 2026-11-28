import type { MetadataRoute } from 'next'

export default function sitemap(): MetadataRoute.Sitemap {
  const baseUrl = 'https://redgo.tn'
  const lastModified = new Date()

  const routes = [
    '',
    '/services',
    '/how-it-works',
    '/drivers',
    '/partners',
    '/faq',
    '/contact',
    '/privacy',
    '/terms',
  ]

  return routes.map((route) => ({
    url: `${baseUrl}${route}`,
    lastModified,
    changeFrequency: route === '' ? 'daily' : 'weekly',
    priority: route === '' ? 1 : route === '/services' ? 0.9 : 0.8,
  }))
}
