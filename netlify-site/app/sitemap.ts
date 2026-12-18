import type { MetadataRoute } from 'next'

const siteUrl = 'https://marshmallowmami.com'

export default function sitemap(): MetadataRoute.Sitemap {
  return [
    {
      url: `${siteUrl}/`,
      changeFrequency: 'monthly',
      priority: 1,
    },
    {
      url: `${siteUrl}/book/`,
      changeFrequency: 'monthly',
      priority: 0.7,
    },
  ]
}
