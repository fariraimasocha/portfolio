import ContactForm from '@/components/contact-form'
import { PageTitle } from '@/components/rows'
import { pageMetadata } from '@/lib/seo'

export const metadata = pageMetadata({
  title: 'Contact',
  description:
    'Get in touch with Farirai Masocha, a software engineer open to remote work on AI products and web apps.',
  path: '/contact'
})

export default function Contact() {
  return (
    <section className='column pb-24 pt-14'>
      <PageTitle lead='Say hi.'>Tell me what you&rsquo;re working on and I&rsquo;ll reply by email.</PageTitle>
      <ContactForm />
    </section>
  )
}
