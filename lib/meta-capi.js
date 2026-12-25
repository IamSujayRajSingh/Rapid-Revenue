// Server side only. Sends a completed booking to Meta's Conversions API, as a second copy of the
// Pixel's `Schedule` event. Both copies carry the same event ID, so Meta counts one booking.
// Sends no name, email or phone number.
const API = 'https://graph.facebook.com/v27.0'

export const EVENT_ID = /^[\w-]{8,64}$/
const FBP = /^fb\.\d\.\d+\.\d+$/
const FBC = /^fb\.\d\.\d+\.[\w.-]{1,500}$/

export function buildBookingEvent({ eventId, pageUrl, fbp, fbc, ip, userAgent }, now = Date.now()) {
  const user = { client_user_agent: userAgent }
  if (ip) user.client_ip_address = ip
  if (FBP.test(fbp || '')) user.fbp = fbp
  if (FBC.test(fbc || '')) user.fbc = fbc
  return {
    event_name: 'Schedule',
    event_time: Math.floor(now / 1000),
    event_id: eventId,
    action_source: 'website',
    event_source_url: pageUrl,
    user_data: user,
    custom_data: { content_name: 'Free strategy call' },
  }
}

/** Returns true when Meta accepted the event. Never throws and never logs the token. */
export async function sendBookingEvent({ pixelId, token, testCode, event }) {
  try {
    const res = await fetch(`${API}/${pixelId}/events`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ data: [event], access_token: token, ...(testCode ? { test_event_code: testCode } : {}) }),
      signal: AbortSignal.timeout(8000),
    })
    const out = await res.json().catch(() => ({}))
    if (res.ok && out.events_received === 1) return true
    console.error('Meta booking event rejected', res.status, out.error?.code, out.error?.error_subcode, out.error?.fbtrace_id)
  } catch (e) {
    console.error('Meta booking event failed', e?.name)
  }
  return false
}
