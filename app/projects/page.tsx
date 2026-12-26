import { ProjectRows, SectionTitle } from '@/components/rows'
import { getProjects } from '@/lib/projects'
import { pageMetadata } from '@/lib/seo'

export const metadata = pageMetadata({
  title: 'Projects',
  description:
    'AI products, developer tools and web apps designed, built and shipped by software engineer Farirai Masocha.',
  path: '/projects'
})

export default async function ProjectsPage() {
  const projects = await getProjects()

  return (
    <section className='mx-auto max-w-5xl px-[clamp(1.25rem,4vw,3rem)] pb-24 pt-28 text-lg'>
      <SectionTitle as='h1' index={`ls ./projects · ${projects.length}`}>
        Everything I&rsquo;ve shipped
      </SectionTitle>
      <ProjectRows as='h2' projects={projects} />
    </section>
  )
}
