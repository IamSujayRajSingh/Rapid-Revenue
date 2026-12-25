// Topic clusters (see docs/seo/topical-authority-map.md). Each blog article has `cluster: <id>`.
// The article template uses this to link spokes to their pillar, list a pillar's spokes,
// choose the matching commercial page and the default offer CTA.
export const CLUSTERS = [
  {
    id: 'rto-cod',
    name: 'RTO & COD',
    pillar: 'reduce-rto-ecommerce-india',
    description: 'Return-to-Origin, COD risk, NDR and courier performance: the operational leaks that quietly decide whether an Indian D2C order makes money.',
    framework: 'Profit Engineering™',
    service: { href: '/anti-rto', label: 'the Anti-RTO Engine™' },
    offer: 'single-problem-fix',
    cta: 'Get your RTO problem diagnosed',
  },
  {
    id: 'meta-roas',
    name: 'Meta Ads & ROAS',
    pillar: 'meta-ads-roas-dropping',
    description: 'Diagnosing ROAS drops, structuring and scaling Meta accounts on Indian budgets, and the creative system that keeps performance steady.',
    framework: 'Messaging & Scale Engineering™',
    service: { href: '/services/meta-ads-management', label: 'Meta Ads Management' },
    offer: 'single-problem-fix',
    cta: 'Fix your ROAS and scaling problems',
  },
  {
    id: 'unit-economics',
    name: 'Unit Economics & Profitability',
    pillar: 'contribution-margin-guide-ecommerce',
    description: 'Contribution margin, break-even ROAS, CAC and the weekly numbers that tell a founder whether growth is adding profit or burning cash.',
    framework: 'Profit Engineering™',
    service: { href: '/services/ecommerce-growth-consulting', label: 'D2C Growth Consulting' },
    offer: 'founder-program',
    cta: 'Get a D2C profitability audit',
  },
  {
    id: 'conversion',
    name: 'Conversion & Shopify',
    pillar: 'shopify-conversion-optimization',
    description: 'Product pages, checkout, COD and trust: turning the traffic you already pay for into delivered orders.',
    framework: 'Psychology & Conversion Engineering™',
    service: { href: '/services/conversion-rate-optimization', label: 'Conversion Rate Optimization' },
    offer: 'single-problem-fix',
    cta: 'Identify your revenue leaks',
  },
  {
    id: 'framework',
    name: 'Profit Engineering™',
    pillar: null,
    description: 'The thinking behind Rapid Revenue’s five-pillar methodology.',
    framework: 'Profit Engineering™',
    service: { href: '/framework', label: 'the Profit Engineering™ framework' },
    offer: 'founder-program',
    cta: 'Explore the Profit Engineering Matrix™',
  },
]

export const getCluster = id => CLUSTERS.find(c => c.id === id)
