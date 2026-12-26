'use client'

import Link from 'next/link'
import { usePathname } from 'next/navigation'

import ThemeToggle from '@/components/theme-toggle'
import { cn } from '@/lib/utils'

const NAV = [
  { href: '/', label: 'Work', match: (path: string) => path === '/' || path.startsWith('/projects') },
  { href: '/posts', label: 'Writing', match: (path: string) => path.startsWith('/posts') }
]

export default function Header() {
  const pathname = usePathname()

  return (
    <header className='column flex items-center justify-between pt-6'>
      <div className='flex items-center'>
        <Link href='/' aria-label='FM, Farirai Masocha, home' className='btn btn-primary btn-icon mr-3 text-sm'>
          FM
        </Link>
        <nav aria-label='Main' className='flex items-center text-base'>
          {NAV.map(({ href, label, match }, i) => (
            <span key={href} className='flex items-center'>
              {i > 0 && <span aria-hidden='true' className='text-muted-foreground'>/</span>}
              <Link
                href={href}
                aria-current={match(pathname) ? 'page' : undefined}
                className={cn(
                  'flex h-10 items-center rounded-lg px-2 font-medium transition-colors hover:text-foreground',
                  match(pathname) ? 'text-foreground' : 'text-muted-foreground'
                )}
              >
                {label}
              </Link>
            </span>
          ))}
        </nav>
      </div>
      <ThemeToggle />
    </header>
  )
}
