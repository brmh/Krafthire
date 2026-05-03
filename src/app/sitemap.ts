import { MetadataRoute } from 'next'

export default function sitemap(): MetadataRoute.Sitemap {
  // Replace with the actual production URL
  const baseUrl = 'https://krafthire.com'
  
  // List of all static routes in the application
  const routes = [
    '',
    '/talent',
    '/partners',
    '/product',
    '/solutions',
    '/why-us',
    '/contact',
  ]

  return routes.map((route) => ({
    url: `${baseUrl}${route}`,
    lastModified: new Date(),
    changeFrequency: 'weekly',
    priority: route === '' ? 1 : 0.8,
  }))
}
