import type { Metadata } from 'next'

export const SITE_URL = 'https://fariraimasocha.co.zw'
export const SITE_NAME = 'Farirai Masocha'
export const HOME_TITLE = 'Farirai Masocha | Software Engineer Building AI Products'
export const HOME_DESCRIPTION =
  'Farirai Masocha is a software engineer building AI products and developer tools, open to remote work. See shipped projects, code and writing.'

export const SOCIALS = [
  { href: 'https://github.com/fariraimasocha', label: 'GitHub' },
  { href: 'https://x.com/fariraimasocha', label: 'X' },
  { href: 'https://www.linkedin.com/in/fariraimasocha', label: 'LinkedIn' }
] as const

const PERSON_ID = `${SITE_URL}/#person`

export const absolute = (path: string) => new URL(path, SITE_URL).toString()

// Share cards go through the image optimizer: the raw screenshots run to 2.6 MB,
// which link-preview crawlers drop.
const shareImage = (image: string) =>
  `/_next/image?url=${encodeURIComponent(image)}&w=1200&q=75`

// Next replaces a parent's openGraph wholesale, so every route states its own.
export function pageMetadata({
  title,
  description,
  path,
  canonical = path,
  image,
  publishedAt
}: {
  title: string
  description?: string
  path: string
  canonical?: string
  image?: string
  publishedAt?: string
}): Metadata {
  const isHome = path === '/'
  const fullTitle = isHome ? title : `${title} | ${SITE_NAME}`
  const images = [
    image
      ? { url: shareImage(image), alt: title }
      : { url: '/og-image.jpg?v=6', width: 1200, height: 630, alt: `${SITE_NAME}, software engineer` }
  ]
  const shared = { title: fullTitle, description, images }

  return {
    title: { absolute: fullTitle },
    description,
    alternates: { canonical },
    openGraph: {
      ...shared,
      url: canonical,
      siteName: SITE_NAME,
      locale: 'en_US',
      ...(publishedAt
        ? {
            type: 'article' as const,
            publishedTime: new Date(publishedAt).toISOString(),
            authors: [SITE_URL]
          }
        : { type: 'website' as const })
    },
    twitter: { card: 'summary_large_image', creator: '@fariraimasocha', ...shared }
  }
}

export function JsonLd({ graph }: { graph: object[] }) {
  const json = JSON.stringify({ '@context': 'https://schema.org', '@graph': graph })
  return (
    <script
      type='application/ld+json'
      dangerouslySetInnerHTML={{ __html: json.replace(/</g, '\\u003c') }}
    />
  )
}

export function homeGraph(sameAs: string[]) {
  return [
    {
      '@type': 'Person',
      '@id': PERSON_ID,
      name: SITE_NAME,
      alternateName: ['Fari', 'fariraimasocha'],
      url: SITE_URL,
      jobTitle: 'Software Engineer',
      description: HOME_DESCRIPTION,
      sameAs
    },
    {
      '@type': 'WebSite',
      '@id': `${SITE_URL}/#website`,
      name: SITE_NAME,
      url: SITE_URL,
      inLanguage: 'en',
      publisher: { '@id': PERSON_ID }
    }
  ]
}

export function articleGraph({
  kind,
  slug,
  title,
  summary,
  image,
  publishedAt,
  url,
  repo
}: {
  kind: 'project' | 'post'
  slug: string
  title: string
  summary?: string
  image?: string
  publishedAt?: string
  url?: string
  repo?: string
}) {
  const section = kind === 'project' ? '/projects' : '/posts'
  const page = absolute(`${section}/${slug}`)
  const links = [url, repo].filter(Boolean)
  const person = { '@type': 'Person', '@id': PERSON_ID, name: SITE_NAME, url: SITE_URL }
  const crumbs = [
    { name: 'Home', item: SITE_URL },
    { name: kind === 'project' ? 'Projects' : 'Writing', item: absolute(section) },
    { name: title, item: page }
  ]

  return [
    {
      '@type': kind === 'project' ? 'CreativeWork' : 'BlogPosting',
      [kind === 'project' ? 'name' : 'headline']: title,
      description: summary,
      image: image && absolute(image),
      datePublished: publishedAt,
      url: page,
      mainEntityOfPage: page,
      author: person,
      ...(links.length > 0 && { sameAs: links })
    },
    {
      '@type': 'BreadcrumbList',
      itemListElement: crumbs.map((c, i) => ({ '@type': 'ListItem', position: i + 1, ...c }))
    }
  ]
}
