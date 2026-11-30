import { pageMetadata } from '@/lib/seo/metadata'

export const metadata = pageMetadata({
  title: 'D2C Growth Results Dashboard',
  path: '/results',
  description: 'The metrics Rapid Revenue tracks across D2C engagements: revenue, MER, conversion rate, CAC, AOV, RTO, contribution margin and retention.',
})

export default function ResultsLayout({ children }) { return children }
