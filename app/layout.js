import { Inter } from 'next/font/google'
import './globals.css'
import Nav from '@/components/site/nav'
import Footer from '@/components/site/footer'
import StickyCTA from '@/components/site/sticky-cta'
import SiteChrome from '@/components/site/site-chrome'
import LiveChat from '@/components/site/live-chat'
import Analytics from '@/components/site/analytics'
import { SITE } from '@/lib/site-config'
import { orgSchema, websiteSchema, JsonLd } from '@/components/seo/schemas'
import { DEFAULT_OG_IMAGE } from '@/lib/seo/metadata'

// preload: false — <body> uses Tailwind's font-sans stack, so these Inter files were preloaded
// on every page without being used. Not preloading them changes nothing visually.
const inter = Inter({ subsets: ['latin'], weight: ['400','500','600','700','800','900'], variable: '--font-inter', display: 'swap', preload: false })

const HOME_TITLE = 'Rapid Revenue | D2C Growth & Profit Engineering Company in India'
const HOME_DESCRIPTION = 'Rapid Revenue helps Indian D2C brands grow profitably with performance marketing, conversion optimization, RTO reduction and Profit Engineering™.'

export const metadata = {
  metadataBase: new URL(SITE.url),
  icons: { icon: '/favicon.png', apple: '/favicon.png' },
  // Defaults describe the home page (app/page.js is a client component and cannot export metadata).
  // Every other page sets its own values through pageMetadata() in lib/seo/metadata.js.
  title: { default: HOME_TITLE, template: `%s — ${SITE.name}` },
  description: HOME_DESCRIPTION,
  publisher: SITE.name,
  formatDetection: { email: false, address: false, telephone: false },
  openGraph: {
    title: HOME_TITLE,
    description: HOME_DESCRIPTION,
    type: 'website',
    url: `${SITE.url}/`,
    siteName: SITE.name,
    locale: 'en_IN',
    images: [DEFAULT_OG_IMAGE],
  },
  twitter: {
    card: 'summary_large_image',
    title: HOME_TITLE,
    description: HOME_DESCRIPTION,
    images: [DEFAULT_OG_IMAGE.url],
  },
  robots: {
    index: true,
    follow: true,
    googleBot: { index: true, follow: true, 'max-image-preview': 'large', 'max-snippet': -1, 'max-video-preview': -1 },
  },
  // './' is resolved against metadataBase + the current route, so every page gets its own
  // canonical URL (a fixed SITE.url here made every page point at the home page).
  alternates: { canonical: './' },
  // Optional ownership verification tags, read from build variables (see .env.example).
  // Nothing is emitted while they are empty. DNS verification needs no code at all.
  verification: {
    ...(process.env.NEXT_PUBLIC_GOOGLE_SITE_VERIFICATION ? { google: process.env.NEXT_PUBLIC_GOOGLE_SITE_VERIFICATION } : {}),
    ...(process.env.NEXT_PUBLIC_BING_SITE_VERIFICATION ? { other: { 'msvalidate.01': process.env.NEXT_PUBLIC_BING_SITE_VERIFICATION } } : {}),
  },
  category: 'business',
  applicationName: SITE.name,
  referrer: 'origin-when-cross-origin',
}

export const viewport = {
  themeColor: '#F5F7FA',
  width: 'device-width',
  initialScale: 1,
  maximumScale: 5,
}

export default function RootLayout({ children }) {
  return (
    <html lang="en-IN" className={inter.variable}>
      <head>
        {/* next/font self-hosts Inter, so no Google Fonts connections are needed. */}
        <link rel="dns-prefetch" href="//calendly.com" />
        <JsonLd data={orgSchema} />
        <JsonLd data={websiteSchema} />
      </head>
      <body className="font-sans antialiased bg-background text-heading selection:bg-highlight selection:text-heading">
        <a href="#main" className="sr-only focus:not-sr-only focus:fixed focus:top-4 focus:left-4 focus:z-50 focus:bg-primary focus:text-primary-foreground focus:px-4 focus:py-2 focus:rounded">Skip to content</a>
        <SiteChrome><Nav /></SiteChrome>
        <div id="main">{children}</div>
        <SiteChrome>
          <Footer />
          <StickyCTA />
        </SiteChrome>
        <Analytics />
        <LiveChat />
      </body>
    </html>
  )
}
