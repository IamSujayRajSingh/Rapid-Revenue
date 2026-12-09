import { FOUNDER } from '@/lib/data/founder'

const toSrcSet = list => list.map(([src, w]) => `${src} ${w}w`).join(', ')

// Responsive AVIF/WebP founder portrait with intrinsic dimensions (no layout shift).
// `priority` is for above-the-fold use where the photo is the LCP element.
export default function FounderPhoto({ sizes = '(min-width: 1024px) 460px, 92vw', priority = false, className = '' }) {
  const img = FOUNDER.image
  return (
    <picture>
      <source type="image/avif" srcSet={toSrcSet(img.sources.avif)} sizes={sizes} />
      <source type="image/webp" srcSet={toSrcSet(img.sources.webp)} sizes={sizes} />
      <img
        src={img.src}
        alt={img.alt}
        width={img.width}
        height={img.height}
        loading={priority ? 'eager' : 'lazy'}
        decoding={priority ? 'sync' : 'async'}
        fetchPriority={priority ? 'high' : 'auto'}
        className={className}
      />
    </picture>
  )
}

// Small square headshot for author boxes and founder introductions (always lazy).
export function FounderHeadshot({ size = 80, className = '' }) {
  const h = FOUNDER.image.headshot
  return (
    <img
      src={h.src}
      srcSet={`${h.src} 1x, ${h.src2x} 2x`}
      alt={h.alt}
      width={size}
      height={size}
      loading="lazy"
      decoding="async"
      className={className}
    />
  )
}
