import { PageTitle, ProjectCards } from '@/components/rows'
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
    <section className='column pb-24 pt-14'>
      <PageTitle lead='Projects.'>Everything I&rsquo;ve shipped, {projects.length} and counting.</PageTitle>
      <div className='mt-14'>
        <ProjectCards as='h2' projects={projects} />
      </div>
    </section>
  )
}
