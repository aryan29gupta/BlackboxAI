import { useEffect, useState } from 'react'
import { useReducedMotion } from 'framer-motion'

interface NumberTickerProps {
  value: number
  decimals?: number
  prefix?: string
  suffix?: string
  duration?: number
}

/**
 * Animated number counter inspired by Magic UI NumberTicker.
 * Source: https://magicui.design/docs/components/number-ticker
 */
export default function NumberTicker({
  value,
  decimals = 0,
  prefix = '',
  suffix = '',
  duration = 750,
}: NumberTickerProps) {
  const prefersReducedMotion = useReducedMotion()
  const [display, setDisplay] = useState(value)

  useEffect(() => {
    if (prefersReducedMotion) {
      setDisplay(value)
      return
    }

    let raf = 0
    const start = performance.now()
    const from = 0

    const tick = (now: number) => {
      const progress = Math.min(1, (now - start) / duration)
      const eased = 1 - Math.pow(1 - progress, 3)
      setDisplay(from + (value - from) * eased)
      if (progress < 1) raf = requestAnimationFrame(tick)
    }

    raf = requestAnimationFrame(tick)
    return () => cancelAnimationFrame(raf)
  }, [value, duration, prefersReducedMotion])

  return (
    <span>
      {prefix}
      {display.toFixed(decimals)}
      {suffix}
    </span>
  )
}
