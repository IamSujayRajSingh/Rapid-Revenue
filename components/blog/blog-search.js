'use client'

import { useState } from 'react'

// Progressive enhancement for /blog: every article card is already in the server HTML. This input
// only hides cards (and empty cluster sections) that do not match, so crawlers and no-JS visitors
// still get the full list.
export default function BlogSearch() {
  const [q, setQ] = useState('')
  const [count, setCount] = useState(null)

  function onChange(e) {
    const value = e.target.value
    setQ(value)
    const terms = value.toLowerCase().split(/\s+/).filter(Boolean)
    let shown = 0
    document.querySelectorAll('[data-article-card]').forEach(card => {
      const hay = card.getAttribute('data-search') || ''
      const match = terms.every(t => hay.includes(t))
      card.hidden = !match
      if (match) shown++
    })
    document.querySelectorAll('[data-cluster-section]').forEach(sec => {
      sec.hidden = terms.length > 0 && !sec.querySelector('[data-article-card]:not([hidden])')
    })
    setCount(terms.length ? shown : null)
  }

  return (
    <div className="max-w-xl">
      <label htmlFor="blog-search" className="text-[11px] tracking-[0.2em] uppercase text-body">Search articles</label>
      <input
        id="blog-search"
        type="search"
        value={q}
        onChange={onChange}
        placeholder="e.g. RTO, break-even ROAS, Shopify checkout"
        className="mt-2 w-full rounded-full border border-border bg-card px-5 py-3 text-[15px] text-heading placeholder:text-body/70 focus:outline-none focus:ring-2 focus:ring-primary/40"
      />
      <p aria-live="polite" className="mt-2 text-[13px] text-body min-h-[1.25rem]">{count === null ? '' : `${count} article${count === 1 ? '' : 's'} found`}</p>
    </div>
  )
}
