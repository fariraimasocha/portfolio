import type { Metadata } from 'next'
import { JetBrains_Mono, Schibsted_Grotesk, Space_Grotesk } from 'next/font/google'

import { SITE_URL } from '@/lib/seo'
import { cn } from '@/lib/utils'

import './globals.css'
import Providers from '@/components/providers'
import BackButton from '@/components/back-button'
import ThemeToggle from '@/components/theme-toggle'
import Cursor from '@/components/cursor'

const spaceGrotesk = Space_Grotesk({ subsets: ['latin'], variable: '--font-sans' })
const schibstedGrotesk = Schibsted_Grotesk({ subsets: ['latin'], variable: '--font-heading' })
const jetbrainsMono = JetBrains_Mono({ subsets: ['latin'], variable: '--font-mono' })

// Titles, canonicals and share cards are set per route with pageMetadata().
export const metadata: Metadata = { metadataBase: new URL(SITE_URL) }

export default function RootLayout({
  children
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang='en' suppressHydrationWarning>
      <head>
        <link rel="apple-touch-icon" sizes="180x180" href="/favicon/apple-touch-icon.png" />
        <link rel="icon" type="image/png" sizes="32x32" href="/favicon/favicon-32x32.png" />
        <link rel="icon" type="image/png" sizes="16x16" href="/favicon/favicon-16x16.png" />
        <link rel="manifest" href="/favicon/site.webmanifest" />
        <link rel="shortcut icon" href="/favicon/favicon.ico" />
        <script defer data-website-id="156k1h0g6l130b1q" src="https://analyitika.farirai.workers.dev/js/script.js"></script>
      </head>
      <body
        className={cn(
          'flex min-h-screen flex-col font-sans antialiased',
          spaceGrotesk.variable,
          schibstedGrotesk.variable,
          jetbrainsMono.variable
        )}
      >
        <Providers>
          <div className='scroll-progress' aria-hidden='true' />
          <BackButton />
          <ThemeToggle />
          <Cursor />
          <main className='grow'>{children}</main>
        </Providers>
      </body>
    </html>
  )
}
