import Image from 'next/image'
import Link from 'next/link'
import {MailLink} from '@/components/mail-link'
import {NavLinks} from './nav-links'

type HeaderProps = {businessName: string; email: string; ctaLabel: string}

export function Header({businessName, email, ctaLabel}: HeaderProps) {
  return (
    <header className="z-10 border-b border-slate-100 bg-paper/90 backdrop-blur md:sticky md:top-0">
      <div className="container-page flex min-h-[72px] flex-wrap items-center justify-center gap-x-4 gap-y-3 py-3 md:justify-between md:py-2.5">
        <Link href="/" className="flex items-center gap-3 no-underline" aria-label={`${businessName} home`}>
          <Image src="/logo-mark.png" alt="" width={48} height={48} priority className="h-12 w-12 flex-none" />
          <span className="flex flex-col leading-[1.05] text-navy">
            <span className="font-serif text-[1.3rem] font-black uppercase tracking-[0.02em]">
              Great Lakes
            </span>
            <span className="text-[0.68rem] font-semibold uppercase tracking-[0.2em]">
              Tile Installation
            </span>
          </span>
        </Link>

        <nav
          aria-label="Main"
          className="flex w-full flex-wrap items-center justify-between gap-x-4 gap-y-1 md:w-auto md:justify-start md:gap-x-6"
        >
          <NavLinks />
          <MailLink className="btn btn-primary hidden px-[1.1rem] py-[0.55rem] md:inline-flex" email={email}>
            {ctaLabel}
          </MailLink>
        </nav>
      </div>
    </header>
  )
}
