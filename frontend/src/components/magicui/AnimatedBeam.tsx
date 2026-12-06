import { useEffect, useId, useState, type RefObject } from 'react'
import { motion, useReducedMotion } from 'framer-motion'
import { cn } from '../../lib/utils'

interface AnimatedBeamProps {
  containerRef: RefObject<HTMLDivElement | null>
  fromRef: RefObject<HTMLDivElement | null>
  toRef: RefObject<HTMLDivElement | null>
  curvature?: number
  gradientStartColor?: string
  gradientStopColor?: string
  duration?: number
  delay?: number
  className?: string
}

/**
 * Animated SVG connection beam between two DOM nodes inspired by Magic UI AnimatedBeam.
 * Source: https://magicui.design/docs/components/animated-beam
 */
export default function AnimatedBeam({
  containerRef,
  fromRef,
  toRef,
  curvature = 0,
  gradientStartColor = '#3B82F6',
  gradientStopColor = '#22C55E',
  duration = 3.2,
  delay = 0,
  className = '',
}: AnimatedBeamProps) {
  const id = useId()
  const prefersReducedMotion = useReducedMotion()
  const [pathD, setPathD] = useState('')
  const [svgDims, setSvgDims] = useState({ width: 0, height: 0 })

  useEffect(() => {
    const updatePath = () => {
      if (!containerRef.current || !fromRef.current || !toRef.current) return
      const containerRect = containerRef.current.getBoundingClientRect()
      const fromRect = fromRef.current.getBoundingClientRect()
      const toRect = toRef.current.getBoundingClientRect()

      const startX = fromRect.left - containerRect.left + fromRect.width / 2
      const startY = fromRect.top - containerRect.top + fromRect.height / 2
      const endX = toRect.left - containerRect.left + toRect.width / 2
      const endY = toRect.top - containerRect.top + toRect.height / 2
      const controlX = (startX + endX) / 2
      const controlY = (startY + endY) / 2 - curvature

      setSvgDims({ width: containerRect.width, height: containerRect.height })
      setPathD(`M ${startX},${startY} Q ${controlX},${controlY} ${endX},${endY}`)
    }

    updatePath()
    const observer = new ResizeObserver(updatePath)
    if (containerRef.current) observer.observe(containerRef.current)
    window.addEventListener('resize', updatePath)

    return () => {
      observer.disconnect()
      window.removeEventListener('resize', updatePath)
    }
  }, [containerRef, fromRef, toRef, curvature])

  if (!pathD) return null

  return (
    <svg
      aria-hidden="true"
      width={svgDims.width}
      height={svgDims.height}
      viewBox={`0 0 ${svgDims.width} ${svgDims.height}`}
      fill="none"
      className={cn('pointer-events-none absolute inset-0', className)}
    >
      <defs>
        <linearGradient id={id} gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor={gradientStartColor} stopOpacity="0" />
          <stop offset="45%" stopColor={gradientStartColor} stopOpacity="0.9" />
          <stop offset="85%" stopColor={gradientStopColor} stopOpacity="0.95" />
          <stop offset="100%" stopColor={gradientStopColor} stopOpacity="0" />
        </linearGradient>
      </defs>
      <path d={pathD} stroke="rgba(148, 163, 184, 0.16)" strokeWidth="2" strokeLinecap="round" />
      {!prefersReducedMotion && (
        <motion.path
          d={pathD}
          stroke={`url(#${id})`}
          strokeWidth="2.5"
          strokeLinecap="round"
          initial={{ pathLength: 0.25, pathOffset: 0 }}
          animate={{ pathOffset: [0, 1] }}
          transition={{
            duration,
            delay,
            repeat: Infinity,
            ease: 'linear',
          }}
        />
      )}
    </svg>
  )
}
