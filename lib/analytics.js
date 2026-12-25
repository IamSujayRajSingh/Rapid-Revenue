// Minimal, privacy-conscious event helper. Sends events to Google Analytics 4 (gtag) and/or a
// Google Tag Manager dataLayer only when one of them has been configured; otherwise it is a no-op.
// Never pass names, emails, phone numbers or form contents as parameters.

export function track(event, params = {}) {
  if (typeof window === 'undefined') return
  const payload = { page_path: window.location.pathname, ...params }
  try {
    if (Array.isArray(window.dataLayer)) window.dataLayer.push({ event, ...payload })
    if (typeof window.gtag === 'function') window.gtag('event', event, payload)
  } catch {
    // Analytics must never break the page.
  }
}

// Classifies a clicked link into a conversion-relevant event name, or null.
export function classifyLink(href = '') {
  if (/calendly\.com\//i.test(href)) return 'book_strategy_call_click'
  if (/linkedin\.com\/in\//i.test(href)) return 'linkedin_profile_click'
  if (/wa\.me\//i.test(href)) return 'whatsapp_click'
  if (/^tel:/i.test(href)) return 'phone_click'
  if (/^mailto:/i.test(href)) return 'email_click'
  if (/(instagram\.com|\/\/x\.com|twitter\.com)\//i.test(href)) return 'social_profile_click'
  return null
}
