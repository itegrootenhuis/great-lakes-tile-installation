import Link from 'next/link'
import {telHref} from '@/lib/contact-links'
import {NavLinks} from './nav-links'

export function Header({businessName, phone}: {businessName: string; phone: string}) {
  return (
    <header className="z-10 border-b border-slate-100 bg-paper/90 backdrop-blur md:sticky md:top-0">
      <div className="container-page flex min-h-[72px] flex-wrap items-center justify-between gap-4 py-2.5">
        <Link href="/" className="flex items-center gap-3 no-underline" aria-label={`${businessName} home`}>
          <span className="brand-mark" aria-hidden="true">
            {/* eslint-disable-next-line @next/next/no-img-element -- cropped via CSS, next/image adds nothing here */}
            <img src="/logo.png" alt="" width={801} height={480} />
          </span>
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
          <a className="btn btn-primary hidden px-[1.1rem] py-[0.55rem] md:inline-flex" href={telHref(phone)}>
            {phone}
          </a>
        </nav>
      </div>
    </header>
  )
}
