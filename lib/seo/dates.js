// Blog dates are displayed at month precision ("May 2025"), so machine-readable dates
// (structured data, Open Graph, sitemap) use the same precision: "2025-05".
const MONTHS = { january: '01', february: '02', march: '03', april: '04', may: '05', june: '06', july: '07', august: '08', september: '09', october: '10', november: '11', december: '12' }

export function isoMonth(label) {
  const m = /^([A-Za-z]+)\s+(\d{4})$/.exec(String(label || '').trim())
  return m && MONTHS[m[1].toLowerCase()] ? `${m[2]}-${MONTHS[m[1].toLowerCase()]}` : undefined
}

const MONTH_NAMES = ['January', 'February', 'March', 'April', 'May', 'June', 'July', 'August', 'September', 'October', 'November', 'December']

/** "2026-12-09" → "9 December 2026"; "2025-05" → "May 2025". Returns the input unchanged otherwise. */
export function formatDate(iso) {
  const m = /^(\d{4})-(\d{2})(?:-(\d{2}))?$/.exec(String(iso || ''))
  if (!m) return iso
  const month = MONTH_NAMES[Number(m[2]) - 1]
  return m[3] ? `${Number(m[3])} ${month} ${m[1]}` : `${month} ${m[1]}`
}

/** Machine-readable publication date of an article: ISO `published`, else the month of its `date` label. */
export const articlePublished = b => b.published || isoMonth(b.date)
