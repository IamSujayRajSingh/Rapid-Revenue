'use client'

import { usePathname } from 'next/navigation'

// Paid-traffic landing pages have one job (booking a call), so the site menu, footer and
// floating buttons are left out there. Every other page is unaffected.
const FOCUSED_PAGES = ['/growth-call']

export default function SiteChrome({ children }) {
  const path = (usePathname() || '').replace(/\/$/, '')
  return FOCUSED_PAGES.includes(path) ? null : children
}
