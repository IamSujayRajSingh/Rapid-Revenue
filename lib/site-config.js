const phone = '+91 70110 22810'
const phoneNumber = phone.replace(/\s/g, '')
const address = {
  streetAddress: "202, Chamber's Mall Office Building, 1865, Rajdanga Main Road",
  addressLocality: 'Kolkata',
  addressRegion: 'West Bengal',
  postalCode: '700107',
  addressCountry: 'IN',
}

export const SITE = {
  name: 'Rapid Revenue',
  tagline: "India's Leading Profit Engineering Company",
  // Preferred production host (www). The apex host redirects here (next.config.js).
  url: 'https://www.therapidrevenue.in',
  description: "Rapid Revenue helps D2C brands engineer profitable growth through Performance Marketing, Conversion Optimization and Profit Engineering. We don't sell advertising — we engineer businesses that advertising can scale profitably.",
  email: 'hello@therapidrevenue.in',
  phone,
  phoneHref: `tel:${phoneNumber}`,
  whatsapp: `https://wa.me/${phoneNumber.slice(1)}?text=Hi%20Rapid%20Revenue%2C%20I%27d%20like%20to%20book%20a%20strategy%20call.`,
  // Company-owned profiles only (Organization.sameAs). Owner-confirmed 2026-11-30.
  social: {
    instagram: 'https://www.instagram.com/rapidrevenueofficial/',
  },
  // The founder's personal profiles. Never use these as company profiles in structured data.
  founderSocial: {
    linkedin: 'https://www.linkedin.com/in/sujay-raj-singh/',
    // Previously shown in the footer; not re-confirmed in the 2026-11-30 brief, so kept out of schema.
    x: 'https://x.com/SujayRajSingh',
  },
  calendly: 'https://calendly.com/sujayrajsingh/strategy-session',
  sprint: 'https://lp1.therapidrevenue.in/profit-engineering-sprint',
  antiRto: 'https://lp.therapidrevenue.in/anti-rto-engine',
  address,
  addressLine: `${address.streetAddress}, ${address.addressLocality}, ${address.addressRegion} ${address.postalCode}`,
  founder: 'Sujay Raj Singh',
  founderTitle: 'Co-Founder & Marketing Head',
}

export const NAV = [
  {
    label: 'About',
    href: '/about',
    children: [
      { label: 'About Rapid Revenue', href: '/about' },
      { label: 'Meet the Founder', href: '/founder' },
      { label: 'Our Philosophy', href: '/philosophy' },
    ],
  },
  {
    label: 'Services',
    href: '/services',
    children: [
      { label: 'All Services', href: '/services' },
      { label: 'Meta Ads Management', href: '/services/meta-ads-management' },
      { label: 'Google Ads Management', href: '/services/google-ads-management' },
      { label: 'Performance Marketing', href: '/services/performance-marketing' },
      { label: 'D2C Growth Consulting', href: '/services/ecommerce-growth-consulting' },
      { label: 'Conversion Rate Optimization', href: '/services/conversion-rate-optimization' },
      { label: 'Landing Page Optimization', href: '/services/landing-page-optimization' },
      { label: 'Sales Funnel Development', href: '/services/sales-funnel-development' },
      { label: 'Shopify Development', href: '/services/shopify-development' },
      { label: 'Email Marketing', href: '/services/email-marketing' },
      { label: 'Marketing Automation', href: '/services/marketing-automation' },
      { label: 'Retention Marketing', href: '/services/retention-marketing' },
      { label: 'Marketplace Growth', href: '/services/marketplace-growth' },
      { label: 'Amazon Growth', href: '/services/amazon-growth' },
      { label: 'Flipkart Growth', href: '/services/flipkart-growth' },
    ],
  },
  {
    label: 'Industries',
    href: '/industries',
    children: [
      { label: 'All Industries', href: '/industries' },
      { label: 'Fashion Brands', href: '/industries/fashion' },
      { label: 'Beauty Brands', href: '/industries/beauty' },
      { label: 'Skincare Brands', href: '/industries/skincare' },
      { label: 'Supplement Brands', href: '/industries/supplements' },
      { label: 'Electronics Brands', href: '/industries/electronics' },
      { label: 'Home Decor Brands', href: '/industries/home-decor' },
      { label: 'Apparel Brands', href: '/industries/apparel' },
    ],
  },
  {
    label: 'Framework',
    href: '/framework',
    children: [
      { label: 'Profit Engineering™', href: '/framework' },
      { label: 'Scale Engineering™', href: '/scale-engineering' },
      { label: 'Our Philosophy', href: '/philosophy' },
    ],
  },
  {
    label: 'Results',
    href: '/results',
    children: [
      { label: 'Portfolio', href: '/portfolio' },
      { label: 'Results Dashboard', href: '/results' },
      { label: 'Case Studies', href: '/case-studies' },
    ],
  },
  {
    label: 'Resources',
    href: '/resources',
    children: [
      { label: 'All Resources', href: '/resources' },
      { label: 'Blog', href: '/blog' },
      { label: 'Resource Library', href: '/library' },
      { label: 'Profit Calculator', href: '/calculator' },
      { label: 'Profit Engineering Sprint™', href: '/sprint' },
      { label: 'Anti-RTO Engine™', href: '/anti-rto' },
      { label: 'FAQs', href: '/faq' },
    ],
  },
  { label: 'Contact', href: '/contact' },
]

export const FOOTER_LINKS = {
  Company: [
    { label: 'About', href: '/about' },
    { label: 'Meet the Founder', href: '/founder' },
    { label: 'Our Philosophy', href: '/philosophy' },
    { label: 'Contact', href: '/contact' },
  ],
  Framework: [
    { label: 'Profit Engineering™', href: '/framework' },
    { label: 'Scale Engineering™', href: '/scale-engineering' },
    { label: 'Profit Engineering Sprint™', href: '/sprint' },
    { label: 'Anti-RTO Engine™', href: '/anti-rto' },
  ],
  Services: [
    { label: 'All Services', href: '/services' },
    { label: 'Meta Ads Management', href: '/services/meta-ads-management' },
    { label: 'Google Ads Management', href: '/services/google-ads-management' },
    { label: 'Conversion Rate Optimization', href: '/services/conversion-rate-optimization' },
    { label: 'Shopify Development', href: '/services/shopify-development' },
    { label: 'Retention Marketing', href: '/services/retention-marketing' },
  ],
  Industries: [
    { label: 'Fashion', href: '/industries/fashion' },
    { label: 'Beauty', href: '/industries/beauty' },
    { label: 'Skincare', href: '/industries/skincare' },
    { label: 'Supplements', href: '/industries/supplements' },
    { label: 'Electronics', href: '/industries/electronics' },
    { label: 'Home Decor', href: '/industries/home-decor' },
    { label: 'Apparel', href: '/industries/apparel' },
  ],
  Resources: [
    { label: 'Portfolio', href: '/portfolio' },
    { label: 'Blog', href: '/blog' },
    { label: 'Resource Library', href: '/library' },
    { label: 'Profit Calculator', href: '/calculator' },
    { label: 'Case Studies', href: '/case-studies' },
    { label: 'Results', href: '/results' },
    { label: 'FAQs', href: '/faq' },
  ],
  Legal: [
    { label: 'Privacy Policy', href: '/privacy' },
    { label: 'Terms & Conditions', href: '/terms' },
    { label: 'Cookies Policy', href: '/cookies' },
  ],
}
