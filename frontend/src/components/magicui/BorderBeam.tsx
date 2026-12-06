import { motion, useReducedMotion } from 'framer-motion'
import { cn } from '../../lib/utils'

interface BorderBeamProps {
  className?: string
  colorFrom?: string
  colorTo?: string
  duration?: number
}

/**
 * Subtle animated border highlight inspired by Magic UI BorderBeam.
 * Source: https://magicui.design/docs/components/border-beam
 */
export default function BorderBeam({
  className = '',
  colorFrom = '#3B82F6',
  colorTo = '#22C55E',
  duration = 7,
}: BorderBeamProps) {
  const prefersReducedMotion = useReducedMotion()

  if (prefersReducedMotion) return null

  return (
    <div
      aria-hidden="true"
      className={cn(
        'pointer-events-none absolute inset-0 overflow-hidden rounded-[inherit]',
        className
      )}
      style={{
        padding: '1px',
        WebkitMask:
          'linear-gradient(#fff 0 0) content-box, linear-gradient(#fff 0 0)',
        WebkitMaskComposite: 'xor',
        maskComposite: 'exclude',
      }}
    >
      <motion.div
        className="absolute -inset-[100%]"
        style={{
          background: `conic-gradient(from 0deg, transparent 0deg 290deg, ${colorFrom} 325deg, ${colorTo} 350deg, transparent 360deg)`,
        }}
        animate={{ rotate: 360 }}
        transition={{ repeat: Infinity, duration, ease: 'linear' }}
      />
    </div>
  )
}
