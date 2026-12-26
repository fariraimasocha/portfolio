import { notFound } from 'next/navigation'

import Article from '@/components/article'
import { getPostBySlug, getPosts } from '@/lib/posts'
import { pageMetadata } from '@/lib/seo'

// Everything is prerendered, so an unknown slug is a 404, not a render attempt.
export const dynamicParams = false

export async function generateStaticParams() {
  const posts = await getPosts()
  return posts.map(post => ({ slug: post.slug }))
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params
  const post = await getPostBySlug(slug)
  if (!post) return {}

  return pageMetadata({
    title: post.metadata.title ?? slug,
    description: post.metadata.summary,
    path: `/posts/${slug}`,
    canonical: post.metadata.canonical,
    publishedAt: post.metadata.publishedAt,
    image: post.metadata.image
  })
}

export default async function Post({ params }: { params: Promise<{ slug: string }> }) {
  const post = await getPostBySlug((await params).slug)
  if (!post) notFound()

  const all = await getPosts()
  const i = all.findIndex(p => p.slug === post.metadata.slug)
  const after = all.length > 1 ? all[(i + 1) % all.length] : undefined
  const next = after && { href: `/posts/${after.slug}`, title: after.title }

  return <Article kind='post' {...post.metadata} slug={(await params).slug} content={post.content} next={next} />
}
