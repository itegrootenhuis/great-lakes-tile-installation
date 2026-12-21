import type {Metadata} from 'next'
import {QuoteWidget} from '@/components/quote-widget'
import {SectionHeading} from '@/components/section-heading'
import {getSiteContent} from '@/sanity/content'

export async function generateMetadata(): Promise<Metadata> {
  const {settings} = await getSiteContent()
  return {
    title: 'Get a Quote',
    description: `Request a free tile installation quote from ${settings.businessName}.`,
  }
}

export default async function QuotePage() {
  const {settings, quote} = await getSiteContent()

  return (
    <section className="section">
      <div className="container-page max-w-[820px]">
        <SectionHeading as="h1" eyebrow={quote.eyebrow} heading={quote.heading} intro={quote.intro} />
        <QuoteWidget phone={settings.phone} email={settings.email} fallback={quote.fallback} />
      </div>
    </section>
  )
}
