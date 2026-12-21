import {mailHref, telHref} from '@/lib/contact-links'

type FooterProps = {
  businessName: string
  tagline: string
  phone: string
  email: string
}

export function Footer({businessName, tagline, phone, email}: FooterProps) {
  return (
    <footer className="bg-navy pt-12 pb-6 text-[#dbe4ec]">
      <div className="container-page flex flex-wrap justify-between gap-6">
        <div>
          <p className="mb-1 font-serif text-[1.2rem] font-bold text-white">{businessName}</p>
          <p className="text-footer-muted">{tagline}</p>
        </div>
        <div className="flex flex-col gap-1">
          <a className="text-white no-underline hover:underline" href={telHref(phone)}>
            {phone}
          </a>
          <a className="text-white no-underline hover:underline" href={mailHref(email)}>
            {email}
          </a>
        </div>
      </div>
      <div className="container-page mt-8 border-t border-white/15 pt-5 text-sm text-footer-muted">
        © {businessName}. All rights reserved.
      </div>
    </footer>
  )
}
