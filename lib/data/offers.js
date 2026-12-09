// Maps content to Rapid Revenue's real, owner-verified offers (prices live in lib/data/founder.js
// ENGAGEMENTS). Every CTA books the existing strategy call on Calendly: the call is where scope
// and the right offer are agreed, so no CTA promises an instant purchase or a non-existent product.
import { SITE } from '@/lib/site-config'
import { ENGAGEMENTS } from '@/lib/data/founder'

const byName = name => ENGAGEMENTS.find(e => e.name === name)

export const OFFERS = {
  'single-problem-fix': {
    engagement: byName('Single Problem Fix'),
    pitch: 'If one problem is costing you the most, the Single Problem Fix diagnoses that one issue and gives you a practical fix plan.',
  },
  'growth-partnership': {
    engagement: byName('Done-for-You Growth Partnership'),
    pitch: 'If you want the ads, creative direction, conversion and unit-economics decisions run as one system, the Done-for-You Growth Partnership is built for that.',
  },
  'founder-program': {
    engagement: byName('12-Week Founder Consultation Program'),
    pitch: 'If you want to build this capability in-house, the 12-Week Founder Consultation Program gives you two one-on-one sessions a week to diagnose, plan and implement.',
  },
}

/** Booking URL with UTM tags so organic content can be attributed in Calendly and GA4. */
export function bookingUrl(medium, campaign) {
  const u = new URL(SITE.calendly)
  u.searchParams.set('utm_source', 'therapidrevenue.in')
  u.searchParams.set('utm_medium', medium)
  if (campaign) u.searchParams.set('utm_campaign', campaign)
  return u.toString()
}
