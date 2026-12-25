'use client'

import { useEffect, useState } from 'react'
import { SITE } from '@/lib/site-config'
import { bookingUrl } from '@/lib/data/offers'
import { track } from '@/lib/analytics'
import { trackBooking } from '@/lib/meta-pixel'
import s from './growth-call.module.css'

const FALLBACK = bookingUrl('landing-page', 'growth-call')
const UTM = ['utm_source', 'utm_medium', 'utm_campaign', 'utm_content', 'utm_term']

// Inline Calendly calendar. UTM tags on the ad's link are passed on, so each booking in Calendly
// shows the ad that produced it. Calendly reports its height and completed bookings by postMessage.
export default function Booking() {
  const [src, setSrc] = useState(null)
  const [link, setLink] = useState(FALLBACK)
  const [height, setHeight] = useState(null)
  const [status, setStatus] = useState('loading') // loading, slow, ready

  useEffect(() => {
    const url = new URL(FALLBACK)
    const incoming = new URLSearchParams(window.location.search)
    if (UTM.some(k => incoming.get(k))) {
      UTM.forEach(k => {
        url.searchParams.delete(k)
        if (incoming.get(k)) url.searchParams.set(k, incoming.get(k))
      })
    }
    setLink(url.toString())
    url.searchParams.set('embed_domain', window.location.hostname)
    url.searchParams.set('embed_type', 'Inline')
    url.searchParams.set('hide_event_type_details', '1')

    // Start once the page itself has finished loading, so the calendar is usually ready before the
    // visitor reaches it without slowing down the first screen.
    const start = () => setSrc(url.toString())
    if (document.readyState === 'complete') start()
    else window.addEventListener('load', start, { once: true })

    function onMessage(e) {
      if (e.origin !== 'https://calendly.com') return
      if (e.data?.event === 'calendly.page_height') {
        const h = parseInt(e.data.payload?.height, 10)
        if (h > 300 && h < 3000) {
          setHeight(h)
          setStatus('ready')
        }
      }
      if (e.data?.event === 'calendly.event_scheduled') {
        track('strategy_call_booked', { cta_location: 'growth-call-calendar' })
        // The ads' conversion event: a completed booking, not a click on a button.
        trackBooking()
      }
    }
    window.addEventListener('message', onMessage)
    return () => {
      window.removeEventListener('load', start)
      window.removeEventListener('message', onMessage)
    }
  }, [])

  useEffect(() => {
    if (!src || status !== 'loading') return
    const timer = setTimeout(() => setStatus('slow'), 10000)
    return () => clearTimeout(timer)
  }, [src, status])

  return (
    <div data-cta-location="growth-call-calendar">
      <div className={s.calendar} style={height ? { height } : undefined}>
        {src && <iframe src={src} title={`Pick a time for your strategy call with ${SITE.founder}`} />}
        {status !== 'ready' && (
          <div className={s.calendarLoading} role="status">
            {status === 'loading' ? (
              <p>Loading available times…</p>
            ) : (
              <p>This is taking longer than usual. <a href={link} target="_blank" rel="noopener">See available times in a new tab</a></p>
            )}
          </div>
        )}
      </div>
      <p className={s.calendarFallback}>
        Calendar not loading? <a href={link} target="_blank" rel="noopener">Open it in a new tab</a>
      </p>
    </div>
  )
}
