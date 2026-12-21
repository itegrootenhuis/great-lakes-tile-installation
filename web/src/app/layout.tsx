import type {Metadata} from 'next'
import {Inter, Merriweather} from 'next/font/google'
import {Footer} from '@/components/footer'
import {Header} from '@/components/header'
import {getSiteContent} from '@/sanity/content'
import './globals.css'

const merriweather = Merriweather({
  variable: '--font-merriweather',
  subsets: ['latin'],
  weight: ['700', '900'],
})

const inter = Inter({
  variable: '--font-inter',
  subsets: ['latin'],
})

export async function generateMetadata(): Promise<Metadata> {
  const {settings} = await getSiteContent()
  return {
    title: {
      default: `${settings.businessName} | ${settings.tagline}`,
      template: `%s | ${settings.businessName}`,
    },
    description: settings.seoDescription,
  }
}

export default async function RootLayout({children}: LayoutProps<'/'>) {
  const {settings} = await getSiteContent()

  return (
    <html lang="en" className={`${merriweather.variable} ${inter.variable}`}>
      <body className="flex min-h-screen flex-col">
        <Header businessName={settings.businessName} phone={settings.phone} />
        <main className="flex-1">{children}</main>
        <Footer
          businessName={settings.businessName}
          tagline={settings.tagline}
          phone={settings.phone}
          email={settings.email}
        />
      </body>
    </html>
  )
}
