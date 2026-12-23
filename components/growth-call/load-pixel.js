'use client'

import { useEffect } from 'react'
import { loadPixel } from '@/lib/meta-pixel'

// Starts the Meta Pixel when the landing page opens. The owner removed the cookie prompt on
// 2026-12-23; /cookies tells visitors about this and how to opt out.
export default function LoadPixel() {
  useEffect(() => { loadPixel() }, [])
  return null
}
