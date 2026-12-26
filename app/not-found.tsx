import Link from 'next/link'

import { PageTitle } from '@/components/rows'

export const metadata = { title: 'Page not found | Farirai Masocha' }

export default function NotFound() {
  return (
    <section className='column pb-24 pt-14'>
      <PageTitle lead='Nothing lives here.'>
        The link may be old, or the project may have moved.
      </PageTitle>
      <div className='mt-10 flex flex-wrap gap-2.5'>
        <Link href='/' className='btn btn-primary'>
          Home
        </Link>
        <Link href='/projects' className='btn'>
          Projects
        </Link>
        <Link href='/posts' className='btn'>
          Writing
        </Link>
      </div>
    </section>
  )
}
