import { pageMetadata } from '@/lib/seo/metadata'
import { JsonLd, webPageSchema, IDS } from '@/components/seo/schemas'

// The contact page is a client component, so its metadata and schema live here.
export const metadata = pageMetadata({
  title: 'Contact Rapid Revenue: Book a D2C Strategy Call',
  path: '/contact',
  description: 'Contact Rapid Revenue to book a strategy call, message us on WhatsApp or send an enquiry about profitable growth for your D2C brand.',
})

export default function ContactLayout({ children }) {
  return (
    <>
      <JsonLd data={webPageSchema({ type: 'ContactPage', path: '/contact', name: 'Contact Rapid Revenue', description: metadata.description, about: { '@id': IDS.organization } })} />
      {children}
    </>
  )
}
