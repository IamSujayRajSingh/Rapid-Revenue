import { NextResponse } from 'next/server'
import { PIXEL_ID, isLiveHost } from '@/lib/meta-pixel'
import { EVENT_ID, buildBookingEvent, sendBookingEvent } from '@/lib/meta-capi'

export const dynamic = 'force-dynamic'

const reply = (result, status = 200) => NextResponse.json({ result }, { status, headers: { 'Cache-Control': 'no-store' } })

// Called by the /growth-call calendar after a completed booking, only when the visitor accepted
// marketing cookies. The origin check stops other websites from calling it; it is not authentication.
export async function POST(request) {
  let origin
  try { origin = new URL(request.headers.get('origin')) } catch { return reply('forbidden', 403) }
  if (!isLiveHost(origin.hostname)) return reply('forbidden', 403)

  const body = await request.json().catch(() => null)
  const userAgent = request.headers.get('user-agent')
  if (body?.consent !== true || typeof body.eventId !== 'string' || !EVENT_ID.test(body.eventId) || !userAgent) {
    return reply('invalid', 400)
  }

  const token = process.env.META_CAPI_TOKEN
  if (!token || !PIXEL_ID) return reply('not_configured')

  const event = buildBookingEvent({
    eventId: body.eventId,
    pageUrl: `${origin.origin}/growth-call`,
    fbp: body.fbp,
    fbc: body.fbc,
    ip: request.headers.get('cf-connecting-ip'),
    userAgent,
  })
  const sent = await sendBookingEvent({ pixelId: PIXEL_ID, token, testCode: process.env.META_TEST_EVENT_CODE, event })
  return sent ? reply('sent') : reply('failed', 502)
}
