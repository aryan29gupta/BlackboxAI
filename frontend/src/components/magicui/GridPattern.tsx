import { useId } from 'react'
import { cn } from '../../lib/utils'

interface GridPatternProps {
  width?: number
  height?: number
  className?: string
}

/**
 * Architectural SVG grid pattern inspired by Magic UI GridPattern.
 * Source: https://magicui.design/docs/components/grid-pattern
 */
export default function GridPattern({
  width = 48,
  height = 48,
  className = '',
}: GridPatternProps) {
  const id = useId()

  return (
    <svg
      aria-hidden="true"
      className={cn(
        'pointer-events-none absolute inset-0 h-full w-full stroke-white/[0.04]',
        className
      )}
    >
      <defs>
        <pattern
          id={id}
          width={width}
          height={height}
          patternUnits="userSpaceOnUse"
        >
          <path d={`M ${width} 0 L 0 0 0 ${height}`} fill="none" strokeWidth="1" />
        </pattern>
      </defs>
      <rect width="100%" height="100%" fill={`url(#${id})`} />
    </svg>
  )
}
