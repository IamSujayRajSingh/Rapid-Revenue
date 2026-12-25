import { pageMetadata } from '@/lib/seo/metadata'

export const metadata = pageMetadata({
  title: 'Ecommerce Profit Calculator for D2C Brands',
  path: '/calculator',
  description: 'An interactive profit diagnostic for D2C brands: model unit economics, advertising efficiency and margin to see where your ecommerce profit leaks.',
})

export default function CalculatorLayout({ children }) { return children }
