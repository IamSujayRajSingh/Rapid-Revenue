'use client'

import { useEffect } from 'react'
import Script from 'next/script'
import { track, classifyLink } from '@/lib/analytics'

// IDs come from build variables (see .env.example). With none set, no third-party script loads.
const GA_ID = process.env.NEXT_PUBLIC_GA_MEASUREMENT_ID
const CF_TOKEN = process.env.NEXT_PUBLIC_CF_WEB_ANALYTICS_TOKEN

export default function Analytics() {
  // One delegated listener records CTA clicks site-wide. A click on a booking link is recorded as
  // a *click*; it does not mean a booking was completed on Calendly.
  useEffect(() => {
    function onClick(e) {
      const el = e.target instanceof Element ? e.target.closest('a[href], [data-track]') : null
      if (!el) return
      const explicit = el.getAttribute('data-track')
      const href = el.getAttribute('href') || ''
      const event = explicit || classifyLink(href)
      if (!event) return
      const zone = el.closest('[data-cta-location]')?.getAttribute('data-cta-location')
        || (el.closest('header') ? 'header' : el.closest('footer') ? 'footer' : el.closest('section[id]')?.id || 'page')
      track(event, {
        cta_location: zone,
        link_text: (el.textContent || '').trim().slice(0, 80),
        ...(href && /^https?:/i.test(href) ? { link_domain: new URL(href).hostname } : {}),
      })
    }
    document.addEventListener('click', onClick, { capture: true })
    return () => document.removeEventListener('click', onClick, { capture: true })
  }, [])

  return (
    <>
      {GA_ID && (
        <>
          <Script src={`https://www.googletagmanager.com/gtag/js?id=${encodeURIComponent(GA_ID)}`} strategy="afterInteractive" />
          <Script id="ga4-init" strategy="afterInteractive">
            {`window.dataLayer=window.dataLayer||[];function gtag(){dataLayer.push(arguments)}gtag('js',new Date());gtag('config',${JSON.stringify(GA_ID)});`}
          </Script>
        </>
      )}
      {CF_TOKEN && (
        <Script src="https://static.cloudflareinsights.com/beacon.min.js" strategy="afterInteractive" data-cf-beacon={JSON.stringify({ token: CF_TOKEN })} />
      )}
    </>
  )
}
