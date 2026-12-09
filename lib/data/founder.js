// Single source of truth for founder facts used by the /founder page, author boxes,
// structured data and /llms.txt. Only owner-supplied, verifiable facts belong here.
// Anything unverified (headline company statistics, extra profiles, exact dates) stays out.

export const FOUNDER = {
  slug: 'sujay-raj-singh',
  name: 'Sujay Raj Singh',
  givenName: 'Sujay Raj',
  familyName: 'Singh',
  jobTitle: 'Co-Founder & Marketing Head',
  roleLine: 'Co-Founder of Rapid Revenue | D2C Growth Strategist | Profit Engineering Specialist',
  path: '/founder',
  // Owner-verified personal profile. Company accounts must never be listed here.
  sameAs: ['https://www.linkedin.com/in/sujay-raj-singh/'],
  linkedin: 'https://www.linkedin.com/in/sujay-raj-singh/',
  education: {
    degree: 'B.Tech in Mechanical Engineering',
    institution: 'Techno India Salt Lake',
    year: 2019,
  },
  shortBio:
    'Sujay Raj Singh is the co-founder and marketing head of Rapid Revenue, a D2C growth and Profit Engineering company. A mechanical engineer by training, he helps Indian ecommerce founders fix unit economics, conversion and RTO before scaling advertising.',
  description:
    'Sujay Raj Singh is a D2C growth strategist, performance marketing professional and co-founder of Rapid Revenue. With a B.Tech in Mechanical Engineering, he approaches marketing through systems thinking, data analysis and business economics, and his approach forms the foundation of Rapid Revenue’s Profit Engineering™ methodology.',
  image: {
    // 4:5 portrait, generated from the owner-supplied photograph (metadata stripped).
    src: '/images/founder/sujay-raj-singh-rapid-revenue.webp',
    width: 1120,
    height: 1400,
    alt: 'Sujay Raj Singh, co-founder of Rapid Revenue and D2C growth strategist',
    sources: {
      avif: [
        ['/images/founder/sujay-raj-singh-rapid-revenue-480.avif', 480],
        ['/images/founder/sujay-raj-singh-rapid-revenue-720.avif', 720],
        ['/images/founder/sujay-raj-singh-rapid-revenue.avif', 1120],
      ],
      webp: [
        ['/images/founder/sujay-raj-singh-rapid-revenue-480.webp', 480],
        ['/images/founder/sujay-raj-singh-rapid-revenue-720.webp', 720],
        ['/images/founder/sujay-raj-singh-rapid-revenue.webp', 1120],
      ],
    },
    headshot: {
      src: '/images/founder/sujay-raj-singh-rapid-revenue-headshot-160.webp',
      src2x: '/images/founder/sujay-raj-singh-rapid-revenue-headshot-320.webp',
      alt: 'Sujay Raj Singh',
    },
    og: { src: '/images/founder/sujay-raj-singh-og.jpg', width: 1200, height: 630 },
  },
  // Updated whenever the founder page content changes (used for ProfilePage dateModified and the sitemap).
  pageUpdated: '2026-11-30',
}

export const FOUNDER_EXPERTISE = [
  { group: 'Strategy & scale', label: 'D2C Growth Strategy', href: '/services/ecommerce-growth-consulting' },
  { group: 'Acquisition & media', label: 'Performance Marketing', href: '/services/performance-marketing' },
  { group: 'Acquisition & media', label: 'Meta Ads', href: '/services/meta-ads-management' },
  { group: 'Acquisition & media', label: 'Google Ads', href: '/services/google-ads-management' },
  { group: 'Profitability & operations', label: 'Ecommerce Profitability', href: '/framework' },
  { group: 'Acquisition & media', label: 'Customer Acquisition Strategy', href: '/services/performance-marketing' },
  { group: 'Conversion & customer', label: 'Conversion Rate Optimization', href: '/services/conversion-rate-optimization' },
  { group: 'Conversion & customer', label: 'Consumer Psychology', href: '/framework' },
  { group: 'Acquisition & media', label: 'Creative and Messaging Strategy', href: '/framework' },
  { group: 'Profitability & operations', label: 'Return-to-Origin Reduction', href: '/blog/reduce-rto-ecommerce-india' },
  { group: 'Profitability & operations', label: 'Ecommerce Unit Economics', href: '/blog/contribution-margin-guide-ecommerce' },
  { group: 'Profitability & operations', label: 'Contribution Margin Optimization', href: '/blog/contribution-margin-guide-ecommerce' },
  { group: 'Conversion & customer', label: 'Shopify Growth', href: '/services/shopify-development' },
  { group: 'Conversion & customer', label: 'Customer Retention', href: '/services/retention-marketing' },
  { group: 'Strategy & scale', label: 'Business Scaling Systems', href: '/scale-engineering' },
  { group: 'Strategy & scale', label: 'Founder Consulting', href: '/services/ecommerce-growth-consulting' },
]

// Topics for Person.knowsAbout (plain strings).
export const FOUNDER_KNOWS_ABOUT = FOUNDER_EXPERTISE.map(e => e.label)

// Articles surfaced in the founder page "thought leadership" section, in priority order.
// They are Rapid Revenue articles; authorship is not attributed to the founder unless confirmed.
export const FOUNDER_READING = [
  'profit-engineering-framework',
  'scale-meta-ads-profitably',
  'contribution-margin-guide-ecommerce',
  'reduce-rto-ecommerce-india',
  'mer-vs-roas',
  'shopify-conversion-optimization',
  'ecommerce-scaling-checklist',
]

// Engagement options supplied by the owner (2026-11-30). Prices as stated; GST treatment unconfirmed.
export const ENGAGEMENTS = [
  {
    name: 'Single Problem Fix',
    price: '₹9,999',
    cadence: 'one-time',
    summary: 'A focused engagement that diagnoses and addresses one specific growth or profitability problem, such as RTO, an unprofitable campaign or a leaking checkout.',
    points: ['One clearly defined problem', 'Diagnosis and a practical fix plan', 'Ideal when you know where it hurts'],
  },
  {
    name: 'Done-for-You Growth Partnership',
    price: 'From ₹35,000/month',
    cadence: 'minimum three months',
    summary: 'Rapid Revenue runs growth with you: advertising, creative direction, conversion and unit-economics decisions managed as one system.',
    points: [
      '₹35,000/month, or ₹50,000/month with creative production included',
      'Or 10% of managed ad spend, whichever applicable amount is higher',
      'Minimum engagement of three months',
    ],
    featured: true,
  },
  {
    name: '12-Week Founder Consultation Program',
    price: '₹1,20,000',
    cadence: '12 weeks',
    summary: 'A founder-led consultation program with two one-on-one sessions per week, designed to diagnose growth challenges and guide your team through implementation.',
    points: ['Two one-on-one sessions every week', 'Diagnosis, roadmap and implementation guidance', 'For founders who want to build capability in-house'],
  },
]

export const FOUNDER_FAQS = [
  {
    q: 'Who is Sujay Raj Singh?',
    a: 'Sujay Raj Singh is the co-founder and marketing head of Rapid Revenue, a D2C growth and Profit Engineering company that works with Indian ecommerce brands. He is a mechanical engineer by training and focuses on making D2C businesses profitable before their advertising is scaled.',
  },
  {
    q: 'Who founded Rapid Revenue?',
    a: 'Rapid Revenue was co-founded by Sujay Raj Singh, who leads marketing at the company. Rapid Revenue helps D2C founders build profitable, scalable businesses using its Profit Engineering™ methodology.',
  },
  {
    q: 'What is Sujay Raj Singh’s professional background?',
    a: 'Sujay holds a B.Tech in Mechanical Engineering from Techno India Salt Lake (2019). He moved from engineering into digital marketing and now works across performance marketing, conversion optimization, RTO reduction and ecommerce unit economics for D2C brands.',
  },
  {
    q: 'What is Profit Engineering?',
    a: 'Profit Engineering™ is Rapid Revenue’s proprietary five-pillar methodology for improving a D2C brand’s underlying business economics before scaling advertising. The pillars are Psychology Engineering™, Messaging Engineering™, Conversion Engineering™, Profit Engineering™ and Scale Engineering™.',
  },
  {
    q: 'How does Rapid Revenue differ from traditional performance marketing agencies?',
    a: 'Rapid Revenue evaluates marketing against business outcomes such as contribution margin, RTO and cash flow, not advertising metrics alone. Many agencies optimise the ad account; Rapid Revenue first fixes conversion, unit economics and operations so that advertising can scale profitably.',
  },
  {
    q: 'What types of D2C brands does Sujay work with?',
    a: 'Sujay mainly works with Indian D2C founders generating roughly ₹3 lakh to ₹50 lakh in monthly revenue and spending about ₹1 lakh to ₹5 lakh a month on advertising. Typical categories include fashion, apparel, skincare, beauty, supplements, healthcare and other ecommerce businesses.',
  },
  {
    q: 'Does Sujay provide one-on-one D2C consulting?',
    a: 'Yes. The 12-Week Founder Consultation Program includes two one-on-one sessions per week with a focus on diagnosis and implementation. Founders who need a single issue solved can start with the Single Problem Fix instead.',
  },
  {
    q: 'How can I book a strategy call with Sujay Raj Singh?',
    a: 'Book a strategy call through the Rapid Revenue booking page linked on this page. The call is used to understand your business, identify what is limiting growth and recommend the most suitable engagement.',
  },
]
