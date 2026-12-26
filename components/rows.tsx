import Image from 'next/image'
import Link from 'next/link'

import type { ProjectMetadata } from '@/lib/projects'
import type { PostMetadata } from '@/lib/posts'
import { cn } from '@/lib/utils'

// Shared building blocks: page titles, section headings, project cards, list rows.

// Two-tone headline: the lead in full ink, the rest a step lighter.
export function PageTitle({ lead, children }: { lead: string; children?: React.ReactNode }) {
  return (
    <h1 className='title'>
      <strong>{lead}</strong> {children}
    </h1>
  )
}

export function SectionHeading({
  children,
  more,
  ruled = false
}: {
  children: React.ReactNode
  more?: { href: string; label: string }
  ruled?: boolean
}) {
  return (
    <div
      className={cn(
        'flex items-baseline justify-between text-base text-muted-foreground',
        ruled ? 'hairline-end relative mb-3 pb-2.5' : 'mb-3'
      )}
    >
      <h2>{children}</h2>
      {more && (
        <Link href={more.href} className='transition-colors hover:text-foreground'>
          {more.label}
        </Link>
      )}
    </div>
  )
}

type Heading = 'h2' | 'h3'

// home-trace.tsx draws its line down the left edge and loops [data-project-title],
// so nothing may sit to the left of that title.
export function ProjectCards({
  projects,
  lead = false,
  as: Title = 'h3'
}: {
  projects: ProjectMetadata[]
  lead?: boolean
  as?: Heading
}) {
  return (
    <ul className='grid gap-x-4 gap-y-8 sm:grid-cols-2'>
      {projects.map((project, i) => {
        const wide = lead && i === 0
        return (
          <li key={project.slug} data-project-slug={project.slug} className={wide ? 'sm:col-span-2' : undefined}>
            <Link href={`/projects/${project.slug}`} className='rise group block rounded-xl'>
              {project.image && (
                <div className='shot aspect-video'>
                  <Image
                    src={project.image}
                    alt={`${project.title} screenshot`}
                    fill
                    priority={i === 0}
                    sizes={wide ? '(min-width: 692px) 644px, 92vw' : '(min-width: 640px) 314px, 92vw'}
                    className='object-cover object-top transition-transform duration-500 ease-out group-hover:scale-[1.02]'
                  />
                </div>
              )}
              <div className={cn('mt-3', wide && 'sm:flex sm:items-baseline sm:gap-2')}>
                <Title data-project-title className='w-fit font-medium'>
                  {project.title}
                </Title>
                <p className={cn('text-pretty leading-snug text-muted-foreground', wide ? 'mt-1.5 sm:mt-0' : 'mt-1.5')}>
                  {project.tagline ?? project.summary}
                </p>
              </div>
            </Link>
          </li>
        )
      })}
    </ul>
  )
}

const row = 'rise group flex items-baseline justify-between gap-6 py-2'

function Year({ children }: { children: React.ReactNode }) {
  return <span className='shrink-0 tabular-nums text-muted-foreground'>{children}</span>
}

const yearOf = (date?: string) => (date ? new Date(date).getUTCFullYear() : '')

const hoverTitle =
  'inline font-medium underline decoration-transparent decoration-1 underline-offset-4 transition-colors group-hover:decoration-[hsl(var(--ink-accent))]'

export function ProjectRows({ projects }: { projects: ProjectMetadata[] }) {
  return (
    <ul>
      {projects.map(project => (
        <li key={project.slug}>
          <Link href={`/projects/${project.slug}`} className={row}>
            <span className='leading-snug'>
              <h3 className={hoverTitle}>{project.title}</h3>{' '}
              <span className='text-muted-foreground sm:ml-1'>{project.tagline ?? project.summary}</span>
            </span>
            <Year>{yearOf(project.publishedAt)}</Year>
          </Link>
        </li>
      ))}
    </ul>
  )
}

export function PostRows({ posts, as: Title = 'h3' }: { posts: PostMetadata[]; as?: Heading }) {
  return (
    <ul>
      {posts.map(post => (
        <li key={post.slug}>
          <Link href={`/posts/${post.slug}`} className={row}>
            <span className='leading-snug'>
              <Title className={hoverTitle}>{post.title}</Title>
            </span>
            <Year>{yearOf(post.publishedAt)}</Year>
          </Link>
        </li>
      ))}
    </ul>
  )
}

export function RoleRows({ roles }: { roles: { company: string; role: string; years: string }[] }) {
  return (
    <ul>
      {roles.map(({ company, role, years }) => (
        <li key={company} className='rise flex items-baseline justify-between gap-6 py-2'>
          <span className='leading-snug'>
            <span className='font-medium'>{company}</span>{' '}
            <span className='text-muted-foreground sm:ml-1'>{role}</span>
          </span>
          <Year>{years}</Year>
        </li>
      ))}
    </ul>
  )
}
