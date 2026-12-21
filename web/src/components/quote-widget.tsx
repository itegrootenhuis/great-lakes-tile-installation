import Script from 'next/script'
import type {SiteContent} from '@/content/fallback'
import {quoteWidget} from '@/config/quote-widget'
import {MailLink} from '@/components/mail-link'

type QuoteWidgetProps = {
  email: string
  fallback: SiteContent['quote']['fallback']
}

/** The single slot for the third-party tile-quote widget. Render it wherever the widget should appear. */
export function QuoteWidget({email, fallback}: QuoteWidgetProps) {
  const {scriptSrc, containerId, attributes} = quoteWidget

  if (scriptSrc.trim()) {
    return (
      <div className="min-h-[220px]">
        <div id={containerId} {...attributes} />
        <Script src={scriptSrc} strategy="afterInteractive" />
      </div>
    )
  }

  return (
    <div className="min-h-[220px] rounded-[10px] border-2 border-dashed border-slate-300 bg-card px-8 py-10 text-center">
      <p className="mb-2 font-serif text-[1.35rem] text-navy">{fallback.heading}</p>
      <p>{fallback.text}</p>
      <div className="mt-6 flex justify-center">
        <MailLink className="btn btn-primary" email={email}>
          {fallback.buttonLabel}
        </MailLink>
      </div>
    </div>
  )
}
