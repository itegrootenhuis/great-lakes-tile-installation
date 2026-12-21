'use client'

import Link from 'next/link'
import {usePathname} from 'next/navigation'

const links = [
  {href: '/', label: 'Home'},
  {href: '/#services', label: 'Services'},
  {href: '/quote', label: 'Get a Quote'},
  {href: '/contact', label: 'Contact'},
]

export function NavLinks() {
  const pathname = usePathname()

  return links.map((link) => {
    const active = link.href === pathname
    return (
      <Link
        key={link.href}
        href={link.href}
        aria-current={active ? 'page' : undefined}
        className={`border-b-2 py-1 text-[0.95rem] font-medium no-underline hover:border-slate hover:text-navy ${
          active ? 'border-slate text-navy' : 'border-transparent text-ink'
        }`}
      >
        {link.label}
      </Link>
    )
  })
}
