import type { MetadataRoute } from 'next'

import { getPosts } from '@/lib/posts'
import { getProjects } from '@/lib/projects'
import { absolute } from '@/lib/seo'

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const [projects, posts] = await Promise.all([getProjects(), getPosts()])

  return [
    ...['/', '/projects', '/posts', '/contact'].map(path => ({ url: absolute(path) })),
    ...projects.map(p => ({
      url: absolute(`/projects/${p.slug}`),
      lastModified: p.publishedAt
    })),
    // Posts with a canonical elsewhere are duplicates; only list the original.
    ...posts
      .filter(p => !p.canonical)
      .map(p => ({ url: absolute(`/posts/${p.slug}`), lastModified: p.publishedAt }))
  ]
}
