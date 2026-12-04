'use client'

import { useId, useState } from 'react'
import { Plus, Minus } from 'lucide-react'
import { faqSchema, JsonLd } from '@/components/seo/schemas'

// Every answer is rendered in the HTML (collapsed with CSS), so readers, search engines and
// answer engines can all access it. FAQ structured data is emitted once, as JSON-LD.
export default function FAQ({ items, title = 'Frequently asked questions', eyebrow = 'FAQ', schema = true, headingLevel = 'h2' }) {
  const [open, setOpen] = useState(0)
  const uid = useId()
  const Heading = headingLevel
  return (
    <section className="relative py-28 px-6">
      {schema && <JsonLd data={faqSchema(items)} />}
      <div className="max-w-4xl mx-auto">
        <div className="text-center mb-14">
          <div className="inline-flex items-center gap-2 text-[11px] tracking-[0.25em] uppercase text-body">
            <span className="h-px w-8 bg-border" />{eyebrow}
          </div>
          <Heading className="mt-4 text-[36px] md:text-[52px] leading-tight font-semibold tracking-[-0.03em] text-gradient">
            {title}
          </Heading>
        </div>
        <div className="space-y-2">
          {items.map((it, i) => {
            const isOpen = open === i
            const panelId = `${uid}-panel-${i}`
            const buttonId = `${uid}-button-${i}`
            return (
              <div key={i} className="rounded-2xl border border-border bg-card overflow-hidden">
                <h3 className="m-0">
                  <button id={buttonId} type="button" onClick={() => setOpen(isOpen ? -1 : i)} aria-expanded={isOpen} aria-controls={panelId}
                          className="w-full flex items-center justify-between gap-4 p-5 md:p-6 text-left">
                    <span className="text-[15px] md:text-[17px] font-medium text-heading">{it.q}</span>
                    {isOpen ? <Minus className="h-4 w-4 text-body flex-shrink-0" aria-hidden="true" /> : <Plus className="h-4 w-4 text-body flex-shrink-0" aria-hidden="true" />}
                  </button>
                </h3>
                <div id={panelId} role="region" aria-labelledby={buttonId} aria-hidden={!isOpen}
                     className={`grid transition-[grid-template-rows,opacity] duration-300 ease-out motion-reduce:transition-none ${isOpen ? 'grid-rows-[1fr] opacity-100' : 'grid-rows-[0fr] opacity-0'}`}>
                  <div className="overflow-hidden">
                    <div className="px-5 md:px-6 pb-6 text-[15px] text-body leading-relaxed">{it.a}</div>
                  </div>
                </div>
              </div>
            )
          })}
        </div>
      </div>
    </section>
  )
}
