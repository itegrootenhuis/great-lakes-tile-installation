import type {ComponentPropsWithoutRef} from 'react'

type MailLinkProps = Omit<ComponentPropsWithoutRef<'a'>, 'href' | 'target' | 'rel'> & {email: string}

export function MailLink({email, children, ...props}: MailLinkProps) {
  return (
    <a {...props} href={`mailto:${email}`} target="_blank" rel="noopener noreferrer">
      {children ?? email}
    </a>
  )
}
