import Image from 'next/image'
import Link from 'next/link'

import DeveloperPortrait from '@/components/developer-portrait'
import HomeTrace from '@/components/home-trace'
import { SimpleIconsGithub } from '@/components/icons/simple-icons/github'
import { SimpleIconsLinkedin } from '@/components/icons/simple-icons/linkedin'
import { SimpleIconsX } from '@/components/icons/simple-icons/x'
import { PageTitle, PostRows, ProjectCards, ProjectRows, RoleRows, SectionHeading } from '@/components/rows'
import { getPosts } from '@/lib/posts'
import { getProjects } from '@/lib/projects'
import { HOME_DESCRIPTION, HOME_TITLE, homeGraph, JsonLd, pageMetadata, SOCIALS } from '@/lib/seo'

export const metadata = pageMetadata({
  title: HOME_TITLE,
  description: HOME_DESCRIPTION,
  path: '/'
})

const SOCIAL_ICONS = { GitHub: SimpleIconsGithub, X: SimpleIconsX, LinkedIn: SimpleIconsLinkedin }

// From public/resume/FariraiMasocha.pdf
const ROLES = [
  { company: 'Tirelo Capital', role: 'Laravel Developer', years: '2024' },
  { company: 'Decentralized Trade Association', role: 'Blockchain Developer', years: '2024' },
  { company: 'Yirifi.ai', role: 'Software Developer', years: '2023' }
]

const STACK = [
  { name: 'Next.js', icon: 'nextjs' },
  { name: 'React', icon: 'react' },
  { name: 'TypeScript', icon: 'typescript' },
  { name: 'Tailwind', icon: 'tailwindcss' },
  { name: 'Cloudflare', icon: 'cloudflare' },
  { name: 'Python', icon: 'python' }
]

export default async function Home() {
  const [projects, posts] = await Promise.all([getProjects(), getPosts()])

  return (
    <HomeTrace>
      <JsonLd graph={homeGraph(SOCIALS.map(s => s.href))} />

      <section className='relative pt-14'>
        <PageTitle lead='Hi, I’m Fari.'>
          A software engineer who builds small, sharp products.
        </PageTitle>
        <p className='mt-12 text-pretty text-secondary-foreground'>
          Farirai Masocha in full. I build AI tools and developer utilities that solve one problem
          properly, like{' '}
          <Link href='/projects/a-linkgenie-website' className='text-link'>
            Linkgenie
          </Link>{' '}
          for writing on LinkedIn and{' '}
          <Link href='/projects/c-fitmycv' className='text-link'>
            FitMyCV
          </Link>{' '}
          for landing interviews.
        </p>
        <ul className='mt-8 flex flex-wrap gap-1.5 sm:gap-2.5'>
          <li>
            <Link href='/contact' className='btn btn-primary'>
              Say hi
            </Link>
          </li>
          <li>
            <Link href='/projects' className='btn'>
              My work
            </Link>
          </li>
          {SOCIALS.map(({ href, label }) => {
            const Icon = SOCIAL_ICONS[label]
            return (
              <li key={href}>
                <a href={href} target='_blank' rel='noopener' aria-label={label} className='btn btn-icon'>
                  <Icon aria-hidden='true' className='size-4' />
                </a>
              </li>
            )
          })}
        </ul>
        {/* Beside the column when there is room for it, below the intro when not. */}
        <div className='mt-14 xl:absolute xl:left-[calc(100%+1.5rem)] xl:top-10 xl:mt-0'>
          <DeveloperPortrait />
        </div>
      </section>

      <section id='work' className='mt-24'>
        <SectionHeading>Work</SectionHeading>
        <ProjectCards projects={projects.slice(0, 3)} lead />
      </section>

      <section className='mt-24'>
        <SectionHeading ruled more={{ href: '/projects', label: `All ${projects.length}` }}>
          Side Projects
        </SectionHeading>
        <ProjectRows projects={projects.slice(3, 8)} />
      </section>

      <section className='mt-24'>
        <SectionHeading ruled>Experience</SectionHeading>
        <RoleRows roles={ROLES} />
      </section>

      <section id='writing' className='mt-24'>
        <SectionHeading ruled more={{ href: '/posts', label: `All ${posts.length}` }}>
          Writing
        </SectionHeading>
        <PostRows posts={posts.slice(0, 3)} />
      </section>

      {/* The space underneath is where the line signs off. */}
      <section className='mt-24 pb-40 motion-reduce:pb-24'>
        <SectionHeading>Tech Stack</SectionHeading>
        {/* 1px gaps over a border-coloured backing draw the inner grid lines. */}
        <ul className='rise grid grid-cols-2 gap-px overflow-hidden rounded-xl border bg-border sm:grid-cols-3'>
          {STACK.map(({ name, icon }) => (
            <li key={name} className='flex h-[7.5rem] flex-col justify-between bg-background p-4 font-medium'>
              <Image
                src={`/icons/brands/${icon}.svg`}
                alt=''
                width={28}
                height={28}
                unoptimized
                className='size-7 object-contain object-left opacity-80 brightness-50 grayscale dark:invert'
              />
              {name}
            </li>
          ))}
        </ul>
      </section>
    </HomeTrace>
  )
}
