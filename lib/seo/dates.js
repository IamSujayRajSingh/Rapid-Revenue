// Blog dates are displayed at month precision ("May 2025"), so machine-readable dates
// (structured data, Open Graph, sitemap) use the same precision: "2025-05".
const MONTHS = { january: '01', february: '02', march: '03', april: '04', may: '05', june: '06', july: '07', august: '08', september: '09', october: '10', november: '11', december: '12' }

export function isoMonth(label) {
  const m = /^([A-Za-z]+)\s+(\d{4})$/.exec(String(label || '').trim())
  return m && MONTHS[m[1].toLowerCase()] ? `${m[2]}-${MONTHS[m[1].toLowerCase()]}` : undefined
}
