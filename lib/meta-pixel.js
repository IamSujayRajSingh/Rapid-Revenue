// Meta Pixel for paid landing pages. Runs on the live domain only (never localhost or previews).
// It loads without asking (owner's decision, 2026-12-23), except for visitors who pressed Decline
// while the site still had a cookie prompt. Keep /cookies in step with any change here.
// Never pass names, emails, phone numbers or form contents to it.
//
// Default: "The Rapid Revenue" dataset in the Rapid Revenue ad account, chosen by the owner
// (2026-12-23). Pixel IDs are public. NEXT_PUBLIC_META_PIXEL_ID overrides it at build time.
const ID = process.env.NEXT_PUBLIC_META_PIXEL_ID || '1565572978966787'
const LIVE_HOST = /(^|\.)therapidrevenue\.in$/
const CONSENT_KEY = 'rr-marketing-consent'

export const PIXEL_ID = /^\d{5,20}$/.test(ID) ? ID : ''

export const isLiveHost = hostname => LIVE_HOST.test(hostname)

export function pixelAvailable() {
  return Boolean(PIXEL_ID) && isLiveHost(window.location.hostname)
}

/** True when the visitor pressed Decline on the earlier cookie prompt. */
function declinedBefore() {
  try { return window.localStorage.getItem(CONSENT_KEY) === 'denied' } catch { return false }
}

export function loadPixel() {
  if (!pixelAvailable() || declinedBefore() || window.fbq) return
  // Meta's standard queue: calls made before fbevents.js arrives are kept and sent afterwards.
  const fbq = function () { fbq.callMethod ? fbq.callMethod.apply(fbq, arguments) : fbq.queue.push(arguments) }
  window.fbq = window._fbq = fbq
  fbq.push = fbq
  fbq.loaded = true
  fbq.version = '2.0'
  fbq.queue = []
  fbq.disablePushState = true // do not follow the visitor to other pages of the site
  const js = document.createElement('script')
  js.async = true
  js.src = 'https://connect.facebook.net/en_US/fbevents.js'
  document.head.appendChild(js)
  fbq('set', 'autoConfig', false, PIXEL_ID) // no automatic button-click or page-content collection
  fbq('init', PIXEL_ID)
  fbq('track', 'PageView')
}

function cookie(name) {
  return document.cookie.split('; ').find(c => c.startsWith(`${name}=`))?.slice(name.length + 1)
}

/**
 * Reports a completed booking twice, from the browser and from our server (/api/booking-event), with
 * one shared ID so Meta counts it once. Does nothing unless the Pixel was started.
 */
export function trackBooking() {
  if (typeof window.fbq !== 'function' || !pixelAvailable()) return
  const eventId = window.crypto?.randomUUID?.() || `${Date.now()}-${Math.random().toString(36).slice(2, 12)}`
  window.fbq('track', 'Schedule', { content_name: 'Free strategy call' }, { eventID: eventId })
  // Meta's script normally stores the ad click ID in _fbc. If it was blocked, use the page address.
  const click = new URLSearchParams(window.location.search).get('fbclid')
  fetch('/api/booking-event', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ eventId, fbp: cookie('_fbp'), fbc: cookie('_fbc') || (click ? `fb.1.${Date.now()}.${click}` : undefined) }),
    keepalive: true,
  }).catch(() => { /* the browser event was already sent */ })
}
