'use client'

import { useEffect, useState } from 'react'
import s from './growth-call.module.css'

// Phone-only button. Hidden while the hero button or the calendar is already on screen.
export default function MobileCta({ label }) {
  const [show, setShow] = useState(false)

  useEffect(() => {
    const visible = new Set()
    const io = new IntersectionObserver(entries => {
      entries.forEach(e => (e.isIntersecting ? visible.add(e.target) : visible.delete(e.target)))
      setShow(visible.size === 0)
    })
    document.querySelectorAll('[data-hides-mobile-cta]').forEach(el => io.observe(el))
    return () => io.disconnect()
  }, [])

  if (!show) return null
  return (
    <div className={s.mobileCta} data-cta-location="growth-call-mobile-bar">
      <a href="#book" className={s.button} data-track="book_cta_click">{label}</a>
    </div>
  )
}
