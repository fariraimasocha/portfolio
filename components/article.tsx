import Image from 'next/image'
import Link from 'next/link'

import MDXContent from '@/components/mdx-content'
import { articleGraph, JsonLd } from '@/lib/seo'
import { formatDate, splitHeading } from '@/lib/utils'

// One layout for a single project and a single post.
export default function Article({
  kind,
  slug,
  title,
  summary,
  image,
  author,
  publishedAt,
  url,
  repo,
  content,
  next
}: {
  kind: 'project' | 'post'
  slug: string
  title?: string
  summary?: string
  image?: string
  author?: string
  publishedAt?: string
  url?: string
  repo?: string
  content: string
  next?: { href: string; title?: string }
}) {
  return (
    <article className='column pb-24 pt-14'>
      <JsonLd
        graph={articleGraph({ kind, slug, title: title ?? slug, summary, image, publishedAt, url, repo })}
      />
      <header>
        <h1 className='title'>
          <strong>{title}</strong>
        </h1>
        {summary && (
          <p className='mt-4 text-pretty text-secondary-foreground'>{summary}</p>
        )}
        <p className='mt-4 text-base tabular-nums text-muted-foreground'>
          {author}
          {author && publishedAt && ' / '}
          {publishedAt && <time dateTime={publishedAt}>{formatDate(publishedAt)}</time>}
        </p>
        {(url || repo) && (
          <div className='mt-8 flex flex-wrap gap-2.5'>
            {url && (
              <a href={url} target='_blank' rel='noopener' className='btn btn-primary'>
                Visit site <span aria-hidden='true'>↗</span>
              </a>
            )}
            {repo && (
              <a href={repo} target='_blank' rel='noopener' className='btn'>
                Source <span aria-hidden='true'>↗</span>
              </a>
            )}
          </div>
        )}
      </header>

      {image && (
        <div className='shot mt-12 aspect-video'>
          <Image
            src={image}
            alt={title || ''}
            fill
            priority
            sizes='(min-width: 692px) 644px, 100vw'
            className='object-cover object-top'
          />
        </div>
      )}

      <div className='prose prose-lg mt-12 max-w-none'>
        <MDXContent source={splitHeading(content).body} />
      </div>

      {/* No dead end: every page hands you somewhere to go next */}
      <footer className='hairline mt-14 pt-8'>
        {next && (
          <Link href={next.href} className='group block'>
            <span className='text-base text-muted-foreground'>Next {kind}</span>
            <span className='mt-1 flex items-baseline justify-between gap-6 text-2xl font-medium leading-tight tracking-[-0.025em]'>
              {next.title}
              <span
                aria-hidden='true'
                className='text-muted-foreground transition-[transform,color] duration-200 group-hover:translate-x-1 group-hover:text-[hsl(var(--ink-accent))]'
              >
                →
              </span>
            </span>
          </Link>
        )}
        <div className='mt-8 flex flex-wrap gap-2.5'>
          <Link href={kind === 'project' ? '/projects' : '/posts'} className='btn'>
            {kind === 'project' ? 'All projects' : 'All posts'}
          </Link>
          <Link href='/contact' className='btn'>
            Say hi
          </Link>
        </div>
      </footer>
    </article>
  )
}
