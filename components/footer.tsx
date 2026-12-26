import Link from 'next/link'

import { SOCIALS } from '@/lib/seo'

export default function Footer() {
  return (
    <footer className='column pb-12 text-base'>
      <div className='flex flex-wrap items-center justify-between gap-x-6 gap-y-3 border-t pt-5 text-muted-foreground'>
        <ul className='flex flex-wrap gap-x-5 gap-y-2'>
          <li>
            <Link href='/contact' className='transition-colors hover:text-foreground'>
              Email
            </Link>
          </li>
          {SOCIALS.map(s => (
            <li key={s.href}>
              <a href={s.href} target='_blank' rel='noopener' className='transition-colors hover:text-foreground'>
                {s.label}
              </a>
            </li>
          ))}
        </ul>
        <p className='flex items-center gap-2'>
          <span aria-hidden='true' className='relative flex size-2'>
            <span className='absolute inline-flex size-full animate-ping rounded-full bg-[hsl(var(--ink-accent))] opacity-60' />
            <span className='relative inline-flex size-2 rounded-full bg-[hsl(var(--ink-accent))]' />
          </span>
          Open to remote work
        </p>
      </div>
    </footer>
  )
}
