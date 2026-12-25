import { pageMetadata } from '@/lib/seo/metadata'

export const metadata = pageMetadata({
  title: 'Resource Library for D2C Founders',
  path: '/library',
  description: 'Guides, templates, calculators, checklists and frameworks from Rapid Revenue to help Indian D2C founders grow profitably.',
})

export default function LibraryLayout({ children }) { return children }
