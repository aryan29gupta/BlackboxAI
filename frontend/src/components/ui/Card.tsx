import { type ReactNode } from 'react'
import { type LucideIcon } from 'lucide-react'
import { cn } from '../../lib/utils'
import NumberTicker from './NumberTicker'

export function Card({
  children,
  className = '',
}: {
  children: ReactNode
  className?: string
}) {
  return (
    <div
      className={cn(
        'relative rounded-xl border border-white/[0.07] bg-[#101720] p-5 shadow-sm',
        className
      )}
    >
      {children}
    </div>
  )
}

interface MetricCardProps {
  label: string
  value?: string
  numericValue?: number
  decimals?: number
  suffix?: string
  delta: string
  status: 'ok' | 'warn' | 'critical' | string
  icon?: LucideIcon
}

export function MetricCard({
  label,
  value,
  numericValue,
  decimals = 0,
  suffix = '',
  delta,
  status,
  icon: Icon,
}: MetricCardProps) {
  const statusColor =
    status === 'critical'
      ? 'text-[#EF4444]'
      : status === 'warn'
        ? 'text-amber-400'
        : 'text-[#22C55E]'

  const badgeBg =
    status === 'critical'
      ? 'bg-[#EF4444]/10 border-[#EF4444]/30'
      : status === 'warn'
        ? 'bg-amber-400/10 border-amber-400/30'
        : 'bg-[#22C55E]/10 border-[#22C55E]/30'

  return (
    <Card className="transition-colors duration-200 hover:border-white/15">
      <div className="flex items-center justify-between">
        <span className="text-xs font-medium uppercase tracking-wider text-[#94A3B8]">
          {label}
        </span>
        {Icon && (
          <div className="rounded-lg border border-white/5 bg-[#151E29] p-1.5 text-[#94A3B8]">
            <Icon size={15} />
          </div>
        )}
      </div>
      <div className="mt-3 text-2xl font-semibold tracking-tight text-[#F8FAFC]">
        {numericValue !== undefined ? (
          <NumberTicker value={numericValue} decimals={decimals} suffix={suffix} />
        ) : (
          value
        )}
      </div>
      <div className="mt-2 flex items-center gap-2">
        <span
          className={cn(
            'inline-flex items-center rounded-md border px-2 py-0.5 text-[11px] font-medium',
            badgeBg,
            statusColor
          )}
        >
          {delta}
        </span>
      </div>
    </Card>
  )
}
