import { type ButtonHTMLAttributes, type ReactNode } from 'react'
import { cn } from '../../lib/utils'

interface ShimmerButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  children: ReactNode
  className?: string
}

/**
 * Premium SaaS CTA button with subtle shimmer sweep inspired by Magic UI ShimmerButton.
 * Source: https://magicui.design/docs/components/shimmer-button
 */
export default function ShimmerButton({
  children,
  className = '',
  ...props
}: ShimmerButtonProps) {
  return (
    <button
      {...props}
      className={cn(
        'group relative inline-flex items-center justify-center gap-2 overflow-hidden rounded-lg bg-[#22C55E] px-5 py-2.5 text-sm font-semibold text-[#080B10] shadow-sm transition-all duration-200 hover:bg-[#22C55E]/90 active:scale-[0.99] disabled:cursor-not-allowed disabled:opacity-50',
        className
      )}
    >
      <span
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 -translate-x-full bg-gradient-to-r from-transparent via-white/30 to-transparent transition-transform duration-700 group-hover:translate-x-full"
      />
      <span className="relative z-10 inline-flex items-center gap-2">{children}</span>
    </button>
  )
}
