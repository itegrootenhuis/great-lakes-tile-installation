import type {Metadata} from 'next'
import Image from 'next/image'
import Link from 'next/link'
import {GalleryCarousel} from '@/components/gallery-carousel'
import {LocalBusinessJsonLd} from '@/components/local-business-json-ld'
import {QuoteWidget} from '@/components/quote-widget'
import {SectionHeading} from '@/components/section-heading'
import {MailLink} from '@/components/mail-link'
import {buildMetadata} from '@/lib/seo'
import {getSiteContent} from '@/sanity/content'
import {urlFor} from '@/sanity/image'

export async function generateMetadata(): Promise<Metadata> {
  const {settings, home} = await getSiteContent()
  return buildMetadata(home.seo, settings, '/')
}

export default async function HomePage() {
  const {settings, home, quote} = await getSiteContent()
  const {hero, services, gallery, whyUs} = home
  const slides = gallery.images.map((image, i) => {
    // Photos close to the 4:3 frame fill it (cropped around the hotspot); others are shown whole.
    const fill = !!image.aspectRatio && Math.abs(image.aspectRatio / (4 / 3) - 1) <= 0.15
    return {
      key: image._key,
      fit: fill ? ('cover' as const) : ('contain' as const),
      src: fill
        ? urlFor(image).width(1600).height(1200).fit('crop').url()
        : urlFor(image).width(1600).fit('max').url(),
      full: urlFor(image).width(2400).fit('max').url(),
      alt: image.alt?.trim() || image.caption?.trim() || `${gallery.heading}, photo ${i + 1}`,
      caption: image.caption,
      lqip: image.lqip,
    }
  })
  const showGallery = slides.length > 0

  return (
    <>
      <LocalBusinessJsonLd settings={settings} services={services.items} />
      <section className="hex-pattern py-[clamp(3rem,7vw,5.5rem)]">
        <div className="container-page grid items-center gap-[clamp(2rem,5vw,4rem)] lg:grid-cols-[1.1fr_1fr]">
          <div>
            <p className="eyebrow">{hero.eyebrow || `Serving ${settings.serviceArea}`}</p>
            <h1 className="heading-1">{hero.heading}</h1>
            <p className="max-w-[34rem] text-[1.15rem] text-muted">{hero.lead}</p>
            <div className="mt-7 flex flex-wrap gap-3">
              {hero.primaryCtaTarget === 'email' ? (
                <MailLink className="btn btn-primary" email={settings.email}>
                  {hero.primaryCtaLabel}
                </MailLink>
              ) : (
                <Link className="btn btn-primary" href="/quote">
                  {hero.primaryCtaLabel}
                </Link>
              )}
            </div>
          </div>
          <div className="hidden overflow-hidden rounded-2xl bg-paper shadow-[0_1px_2px_rgba(30,58,86,0.08),0_18px_40px_-18px_rgba(30,58,86,0.35)] lg:block">
            <Image
              src="/logo.png"
              alt={`${settings.businessName} logo`}
              width={801}
              height={480}
              priority
              className="h-auto w-full scale-[1.03]"
            />
          </div>
        </div>
      </section>

      <section id="services" className="section section-alt">
        <div className="container-page">
          <SectionHeading eyebrow={services.eyebrow} heading={services.heading} intro={services.intro} />
          <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {services.items.map((service, i) => (
              <article
                key={service._key ?? i}
                className="rounded-[10px] border border-slate-100 bg-paper px-6 pt-6 pb-4"
              >
                <span className="hex mb-4" aria-hidden="true" />
                <h3 className="mb-3 text-[1.2rem] font-bold">{service.title}</h3>
                <p className="text-[0.98rem] text-muted">{service.description}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      {showGallery && (
        <section id="gallery" className="section">
          <div className="container-page">
            <SectionHeading eyebrow={gallery.eyebrow} heading={gallery.heading} intro={gallery.intro} />
            <GalleryCarousel slides={slides} label={gallery.heading} />
          </div>
        </section>
      )}

      <section id="why-us" className={showGallery ? 'section section-alt' : 'section'}>
        <div className="container-page grid items-start gap-[clamp(2rem,5vw,4rem)] lg:grid-cols-[1fr_1.2fr]">
          <SectionHeading eyebrow={whyUs.eyebrow} heading={whyUs.heading} intro={whyUs.intro} />
          <ul className="grid gap-x-8 gap-y-7 sm:grid-cols-2">
            {whyUs.items.map((reason, i) => (
              <li key={reason._key ?? i} className="border-t-[3px] border-slate pt-4">
                <h3 className="mb-3 text-[1.2rem] font-bold">{reason.title}</h3>
                <p className="text-[0.98rem] text-muted">{reason.description}</p>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section id="quote" className={showGallery ? 'section' : 'section section-alt'}>
        <div className="container-page max-w-[820px]">
          <SectionHeading eyebrow={home.quote.eyebrow} heading={home.quote.heading} />
          <QuoteWidget email={settings.email} fallback={quote.fallback} />
        </div>
      </section>
    </>
  )
}
