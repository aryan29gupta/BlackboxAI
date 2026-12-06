import { Menu, Play, RotateCcw } from 'lucide-react'
import { useSimulation } from '../../context/SimulationContext'
import { cn } from '../../lib/utils'

interface TopbarProps {
  title: string
  onOpenMobileMenu: () => void
}

export default function Topbar({ title, onOpenMobileMenu }: TopbarProps) {
  const { simulationActive, startSimulation, resetSimulation } = useSimulation()

  return (
    <header className="flex h-14 shrink-0 items-center justify-between border-b border-white/[0.06] bg-[#080B10]/95 px-4 backdrop-blur-sm sm:px-6">
      <div className="flex items-center gap-3">
        <button
          type="button"
          onClick={onOpenMobileMenu}
          aria-label="Open navigation"
          className="rounded-md p-1.5 text-[#94A3B8] hover:bg-[#151E29] hover:text-[#F8FAFC] lg:hidden"
        >
          <Menu size={18} />
        </button>
        <h1 className="text-base font-semibold tracking-tight text-[#F8FAFC]">
          {title}
        </h1>
      </div>

      <div className="flex items-center gap-3">
        <div
          className={cn(
            'hidden items-center gap-2 rounded-full border px-3 py-1 text-xs font-medium sm:inline-flex',
            simulationActive
              ? 'border-[#EF4444]/40 bg-[#EF4444]/10 text-[#EF4444]'
              : 'border-[#22C55E]/35 bg-[#22C55E]/10 text-[#22C55E]'
          )}
        >
          <span
            className={cn(
              'h-2 w-2 rounded-full',
              simulationActive ? 'bg-[#EF4444]' : 'bg-[#22C55E]'
            )}
          />
          {simulationActive ? 'CRITICAL INCIDENT' : 'ALL SYSTEMS HEALTHY'}
        </div>

        {!simulationActive ? (
          <button
            type="button"
            onClick={startSimulation}
            className="inline-flex items-center gap-1.5 rounded-lg bg-[#22C55E] px-3.5 py-1.5 text-xs font-semibold text-[#080B10] transition-colors hover:bg-[#22C55E]/90"
          >
            <Play size={13} />
            Start Incident Simulation
          </button>
        ) : (
          <button
            type="button"
            onClick={resetSimulation}
            className="inline-flex items-center gap-1.5 rounded-lg border border-white/15 bg-[#151E29] px-3.5 py-1.5 text-xs font-medium text-[#F8FAFC] transition-colors hover:bg-[#151E29]/80"
          >
            <RotateCcw size={13} />
            Reset Simulation
          </button>
        )}
      </div>
    </header>
  )
}
