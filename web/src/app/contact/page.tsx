import type {Metadata} from 'next'
import {SectionHeading} from '@/components/section-heading'
import {mailHref, telHref} from '@/lib/contact-links'
import {getSiteContent} from '@/sanity/content'

export async function generateMetadata(): Promise<Metadata> {
  const {settings} = await getSiteContent()
  return {
    title: 'Contact',
    description: `Contact ${settings.businessName} for a free tile installation estimate.`,
  }
}

function ContactCard({label, value, href, hint}: {label: string; value: string; href: string; hint: string}) {
  return (
    <a
      href={href}
      className="flex flex-col gap-1.5 rounded-[10px] border border-t-4 border-slate-100 border-t-slate bg-card px-7 py-8 no-underline transition hover:-translate-y-0.5 hover:shadow-[0_14px_30px_-16px_rgba(30,58,86,0.4)]"
    >
      <span className="text-[0.8rem] font-semibold uppercase tracking-[0.16em] text-slate">{label}</span>
      <span className="font-serif text-[clamp(1.15rem,2.4vw,1.5rem)] font-bold break-words text-navy">
        {value}
      </span>
      <span className="text-[0.9rem] text-muted">{hint}</span>
    </a>
  )
}

export default async function ContactPage() {
  const {settings, contact} = await getSiteContent()

  return (
    <section className="section">
      <div className="container-page max-w-[860px]">
        <SectionHeading as="h1" eyebrow={contact.eyebrow} heading={contact.heading} intro={contact.intro} />
        <div className="grid gap-5 sm:grid-cols-2">
          <ContactCard label="Phone" value={settings.phone} href={telHref(settings.phone)} hint="Tap to call" />
          <ContactCard label="Email" value={settings.email} href={mailHref(settings.email)} hint="Tap to email" />
        </div>
        <p className="mt-8 text-muted">
          {contact.closingNote || `Proudly serving homeowners across ${settings.serviceArea}.`}
        </p>
      </div>
    </section>
  )
}
