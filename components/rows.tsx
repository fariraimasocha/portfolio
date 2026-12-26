import Image from 'next/image'
import Link from 'next/link'

import type { ProjectMetadata } from '@/lib/projects'
import type { PostMetadata } from '@/lib/posts'
import { formatDate } from '@/lib/utils'

// Shared building blocks for the hairline look: home, /projects, /posts.

export const pill =
  'inline-flex items-center gap-1.5 rounded-full border border-foreground/80 px-5 py-2 font-mono text-sm uppercase tracking-wider transition-colors duration-150 hover:border-[hsl(var(--ink-accent))] hover:bg-accent hover:text-accent-foreground focus-visible:border-[hsl(var(--ink-accent))] focus-visible:bg-accent focus-visible:text-accent-foreground focus-visible:outline-none'

const row =
  'group grid grid-cols-[1fr_auto] items-baseline gap-x-6 px-1 py-4 transition-colors duration-150 hover:bg-accent/50 sm:grid-cols-[minmax(10rem,16rem)_1fr_auto]'

export function Label({ children }: { children: React.ReactNode }) {
  return (
    <span className='font-mono text-xs uppercase tracking-widest text-[hsl(var(--ink-accent))]'>
      {'// '}
      {children}
    </span>
  )
}

export function SectionTitle({
  index,
  as: Tag = 'h2',
  children
}: {
  index: string
  as?: 'h1' | 'h2'
  children: React.ReactNode
}) {
  return (
    <div>
      <Label>{index}</Label>
      <Tag
        className={
          Tag === 'h1'
            ? 'mt-3 text-balance text-[clamp(2.25rem,1.4rem+3vw,3.75rem)] font-medium leading-[1.05] tracking-[-0.025em]'
            : 'mt-2 text-balance text-[clamp(1.5rem,1.1rem+1.9vw,2.25rem)] font-medium leading-tight tracking-[-0.02em]'
        }
      >
        {children}
      </Tag>
    </div>
  )
}

function Arrow({ char }: { char: string }) {
  return (
    <span
      aria-hidden='true'
      className='font-mono text-xl leading-none text-muted-foreground transition-[transform,color] duration-200 group-hover:-translate-y-[3px] group-hover:translate-x-[3px] group-hover:text-[hsl(var(--ink-accent))]'
    >
      {char}
    </span>
  )
}

type RowHeading = { as?: 'h2' | 'h3' }

// The screenshot stays on the right: home-trace.tsx runs its line down the left
// edge and loops [data-project-title], so nothing may sit between the two.
export function ProjectRows({
  projects,
  as: Heading = 'h3'
}: { projects: ProjectMetadata[] } & RowHeading) {
  return (
    <ul className='hairline-end relative mt-10'>
      {projects.map(project => (
        <li key={project.slug} data-project-slug={project.slug} className='hairline'>
          <Link
            href={`/projects/${project.slug}`}
            className='group grid grid-cols-[1fr_auto] gap-x-6 px-1 py-6 transition-colors duration-150 hover:bg-accent/50 sm:grid-cols-[1fr_minmax(13rem,20rem)_auto] sm:gap-x-8 sm:py-8'
          >
            <div>
              <Heading
                data-project-title
                className='w-fit text-[clamp(1.35rem,1.1rem+1vw,1.75rem)] font-medium leading-tight tracking-[-0.02em]'
              >
                {project.title}
              </Heading>
              <p className='mt-3 max-w-md text-pretty text-base leading-relaxed text-muted-foreground'>
                {project.summary}
              </p>
            </div>
            {project.image && (
              <div className='relative col-span-2 row-start-2 mt-5 aspect-video overflow-hidden rounded-md border border-foreground/15 bg-card transition-colors duration-200 group-hover:border-[hsl(var(--ink-accent))] sm:col-span-1 sm:col-start-2 sm:row-start-1 sm:mt-0'>
                <Image
                  src={project.image}
                  alt={`${project.title} screenshot`}
                  fill
                  sizes='(min-width: 640px) 320px, 92vw'
                  className='object-cover object-top'
                />
              </div>
            )}
            <span className='col-start-2 row-start-1 sm:col-start-3'>
              <Arrow char='↗' />
            </span>
          </Link>
        </li>
      ))}
    </ul>
  )
}

export function PostRows({
  posts,
  as: Heading = 'h3'
}: { posts: PostMetadata[] } & RowHeading) {
  return (
    <ul className='hairline-end relative mt-10'>
      {posts.map(post => (
        <li key={post.slug} className='hairline'>
          <Link href={`/posts/${post.slug}`} className={row}>
            <span className='font-mono text-xs uppercase tracking-wider text-muted-foreground tabular-nums sm:pt-1'>
              {post.publishedAt ? formatDate(post.publishedAt) : ''}
            </span>
            <Heading className='col-start-1 row-start-2 text-lg font-medium leading-snug tracking-[-0.01em] sm:col-start-auto sm:row-start-auto'>
              {post.title}
            </Heading>
            <span className='col-start-2 row-start-1 sm:col-start-auto sm:row-start-auto'>
              <Arrow char='→' />
            </span>
          </Link>
        </li>
      ))}
    </ul>
  )
}
