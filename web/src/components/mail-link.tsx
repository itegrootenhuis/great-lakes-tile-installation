import type {ComponentPropsWithoutRef} from 'react'
import {getSiteContent} from '@/sanity/content'

type MailLinkProps = Omit<ComponentPropsWithoutRef<'a'>, 'href' | 'target' | 'rel'> & {email: string}

export async function MailLink({email, children, ...props}: MailLinkProps) {
  const {settings} = await getSiteContent()
  const subject = settings.emailSubject ? `?subject=${encodeURIComponent(settings.emailSubject)}` : ''
  return (
    <a {...props} href={`mailto:${email}${subject}`} target="_blank" rel="noopener noreferrer">
      {children ?? email}
    </a>
  )
}
