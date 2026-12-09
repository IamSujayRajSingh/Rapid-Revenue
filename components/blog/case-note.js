import { CASE_STUDY_APPROVED, FEATURED_CASE } from '@/lib/data/proof'

// Renders the featured client result only after the owner has approved it (lib/data/proof.js).
// Until then it renders nothing, so articles can mark where proof belongs without publishing it.
export default function CaseNote() {
  if (!CASE_STUDY_APPROVED) return null
  const c = FEATURED_CASE
  return (
    <aside aria-label={c.label} className="my-8 rounded-2xl border border-primary/30 bg-card p-6">
      <p className="text-[11px] tracking-[0.2em] uppercase text-body">{c.label}</p>
      <dl className="mt-4 grid grid-cols-2 gap-4 text-[15px]">
        <div><dt className="text-body">RTO</dt><dd className="text-heading font-semibold">{c.before.rto} → {c.after.rto}</dd></div>
        <div><dt className="text-body">ROAS</dt><dd className="text-heading font-semibold">{c.before.roas} → {c.after.roas}</dd></div>
      </dl>
      <p className="mt-4 text-[14px] text-body">Period: {c.period}. Changes made together: {c.interventions.join('; ')}.</p>
      <p className="mt-2 text-[13px] text-body italic">{c.qualification}</p>
    </aside>
  )
}
