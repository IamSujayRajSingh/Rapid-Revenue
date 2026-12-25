'use client'

import { useState } from 'react'
import s from './growth-call.module.css'

const inr = n => `₹${Math.round(n).toLocaleString('en-IN')}`
const toNumber = v => Number(String(v).replace(/\D/g, '').slice(0, 10)) || 0

const FIELDS = [
  { key: 'spend', label: 'Ad spend last month', prefix: '₹' },
  { key: 'customers', label: 'Customers those ads brought in' },
  { key: 'sale', label: 'Average sale value', prefix: '₹' },
]

function verdict({ spend, customers, sale }) {
  if (!spend) return { big: '₹0', text: 'Enter last month’s ad spend to see what each customer cost you.' }
  if (!customers) return { big: inr(spend), text: 'spent, and no customers to show for it. That is the first thing to fix.' }
  const cost = spend / customers
  if (!sale) return { big: inr(cost), text: 'is what you paid for each customer. Add your average sale value to see if that works.' }
  if (cost > sale) return { big: inr(cost), text: `to win a customer who pays you ${inr(sale)}. You lose ${inr(cost - sale)} on that sale before any other cost.` }
  if (cost === sale) return { big: inr(cost), text: 'to win a customer who pays you the same amount. The ads take the whole sale.' }
  return { big: inr(cost), text: `to win a customer who pays you ${inr(sale)}. That leaves ${inr(sale - cost)} to cover every other cost and your profit.` }
}

// Runs entirely in the browser. Nothing typed here is stored or sent.
export default function SpendCheck() {
  const [v, setV] = useState({ spend: 100000, customers: 8, sale: 10000 })
  const [edited, setEdited] = useState(false)
  const result = verdict(v)

  return (
    <div className={s.check}>
      <h2 className={s.checkTitle}>What does one customer cost you?</h2>
      <p className={s.checkNote}>{edited ? 'Based on your numbers. Nothing is saved.' : 'Example numbers. Type in yours.'}</p>
      <div className={s.fields}>
        {FIELDS.map(f => (
          <label key={f.key} className={s.field}>
            <span>{f.label}</span>
            <span className={s.inputWrap}>
              {f.prefix && <span aria-hidden="true">{f.prefix}</span>}
              <input
                type="text"
                inputMode="numeric"
                autoComplete="off"
                value={v[f.key] ? v[f.key].toLocaleString('en-IN') : ''}
                placeholder="0"
                onChange={e => { setEdited(true); setV({ ...v, [f.key]: toNumber(e.target.value) }) }}
              />
            </span>
          </label>
        ))}
      </div>
      <p className={s.result} aria-live="polite">
        <strong>{result.big}</strong>
        <span>{result.text}</span>
      </p>
    </div>
  )
}
