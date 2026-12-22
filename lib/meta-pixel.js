// Meta Pixel for paid landing pages. Runs on the live domain only (never localhost or previews),
// and is never loaded before the visitor accepts (the Cookies Policy promises consent for marketing
// cookies). Never pass names, emails, phone numbers or form contents to it.
//
// Default: "The Rapid Revenue" dataset in the Rapid Revenue ad account, chosen by the owner
// (2026-12-23). Pixel IDs are public. NEXT_PUBLIC_META_PIXEL_ID overrides it at build time.
const ID = process.env.NEXT_PUBLIC_META_PIXEL_ID || '1565572978966787'
const LIVE_HOST = /(^|\.)therapidrevenue\.in$/
const CONSENT_KEY = 'rr-marketing-consent'

const PIXEL_ID = /^\d{5,20}$/.test(ID) ? ID : ''

export function pixelAvailable() {
  return Boolean(PIXEL_ID) && LIVE_HOST.test(window.location.hostname)
}

/** 'granted', 'denied' or null when the visitor has not chosen yet. */
export function getConsent() {
  try { return window.localStorage.getItem(CONSENT_KEY) } catch { return null }
}

export function saveConsent(value) {
  try { window.localStorage.setItem(CONSENT_KEY, value) } catch { /* private mode: ask again next visit */ }
}

export function loadPixel() {
  if (!pixelAvailable() || window.fbq) return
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

/** Sends a Meta standard event. Does nothing unless the Pixel was loaded. */
export function trackMeta(event, params = {}) {
  if (typeof window.fbq === 'function') window.fbq('track', event, params)
}
