import type {ComponentPropsWithoutRef} from 'react'
import {getSiteContent} from '@/sanity/content'

type MailLinkProps = Omit<ComponentPropsWithoutRef<'a'>, 'href' | 'target' | 'rel'> & {email: string}

export async function MailLink({email, children, ...props}: MailLinkProps) {
  const {settings} = await getSiteContent()
  const query = [
    settings.emailSubject && `subject=${encodeURIComponent(settings.emailSubject)}`,
    // RFC 6068: line breaks in a mailto body must be CRLF (%0D%0A).
    settings.emailBody && `body=${encodeURIComponent(settings.emailBody.replace(/\r?\n/g, '\r\n'))}`,
  ].filter(Boolean)
  const href = `mailto:${email}${query.length ? `?${query.join('&')}` : ''}`
  return (
    <a {...props} href={href} target="_blank" rel="noopener noreferrer">
      {children ?? email}
    </a>
  )
}
