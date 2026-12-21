import type {SiteContent} from '@/content/fallback'
import {MailLink} from '@/components/mail-link'

type FooterProps = {
  footer: SiteContent['settings']['footer']
  email: string
}

export function Footer({footer, email}: FooterProps) {
  return (
    <footer className="bg-navy pt-12 pb-6 text-[#dbe4ec]">
      <div className="container-page flex flex-wrap justify-between gap-6">
        <div>
          <p className="mb-1 font-serif text-[1.2rem] font-bold text-white">{footer.heading}</p>
          <p className="text-footer-muted">{footer.text}</p>
        </div>
        <MailLink className="self-start text-white no-underline hover:underline" email={email}>
          {email}
        </MailLink>
      </div>
      <div className="container-page mt-8 border-t border-white/15 pt-5 text-sm text-footer-muted">
        {footer.copyright}
      </div>
    </footer>
  )
}
