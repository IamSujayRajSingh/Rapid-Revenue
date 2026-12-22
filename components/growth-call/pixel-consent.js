'use client'

import { useEffect, useState } from 'react'
import Link from 'next/link'
import { pixelAvailable, getConsent, saveConsent, loadPixel } from '@/lib/meta-pixel'
import s from './growth-call.module.css'

export default function PixelConsent() {
  const [ask, setAsk] = useState(false)

  useEffect(() => {
    if (!pixelAvailable()) return
    const consent = getConsent()
    if (consent === 'granted') loadPixel()
    else if (consent !== 'denied') setAsk(true)
  }, [])

  function choose(value) {
    saveConsent(value)
    setAsk(false)
    if (value === 'granted') loadPixel()
  }

  if (!ask) return null
  return (
    <div className={s.consent} role="region" aria-label="Cookie choice">
      <p>Can we use Meta cookies to see which ads lead to bookings? <Link href="/cookies">Cookies Policy</Link></p>
      <div>
        <button type="button" onClick={() => choose('denied')}>Decline</button>
        <button type="button" onClick={() => choose('granted')}>Accept</button>
      </div>
    </div>
  )
}
