import { useState } from 'react'
import { Link } from 'react-router-dom'
import { motion, useReducedMotion } from 'framer-motion'
import { ArrowRight, ChevronDown, ChevronUp, Search } from 'lucide-react'
import DashboardLayout from '../components/layout/DashboardLayout'
import { Card } from '../components/ui/Card'
import { useSimulation } from '../context/SimulationContext'
import { cn } from '../lib/utils'

export default function Incidents() {
  const { incidents } = useSimulation()
  const prefersReducedMotion = useReducedMotion()
  const [statusFilter, setStatusFilter] = useState<'all' | 'investigating' | 'resolved'>('all')
  const [query, setQuery] = useState('')
  const [expandedId, setExpandedId] = useState<string | null>('INC-1042')

  const filtered = incidents.filter((inc) => {
    const matchesStatus = statusFilter === 'all' || inc.status === statusFilter
    const q = query.trim().toLowerCase()
    const matchesQuery =
      !q ||
      inc.id.toLowerCase().includes(q) ||
      inc.title.toLowerCase().includes(q) ||
      inc.service.toLowerCase().includes(q)
    return matchesStatus && matchesQuery
  })

  return (
    <DashboardLayout title="Incidents">
      {/* Controls */}
      <Card>
        <div className="flex flex-wrap items-center justify-between gap-4">
          <div className="flex items-center gap-2 rounded-lg border border-white/10 bg-[#151E29] px-3 py-1.5">
            <Search size={14} className="text-[#94A3B8]" />
            <input
              type="text"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Search incidents, IDs, or services..."
              className="w-56 bg-transparent text-xs text-[#F8FAFC] placeholder-[#94A3B8] outline-none sm:w-72"
            />
          </div>

          <div className="inline-flex rounded-lg border border-white/10 bg-[#151E29] p-0.5">
            {(['all', 'investigating', 'resolved'] as const).map((tab) => (
              <button
                key={tab}
                type="button"
                onClick={() => setStatusFilter(tab)}
                className={cn(
                  'rounded-md px-3 py-1 text-xs font-medium capitalize transition-colors',
                  statusFilter === tab
                    ? 'bg-[#3B82F6] text-white'
                    : 'text-[#94A3B8] hover:text-[#F8FAFC]'
                )}
              >
                {tab}
              </button>
            ))}
          </div>
        </div>
      </Card>

      {/* Incident List */}
      <Card>
        <div className="mb-4 flex items-center justify-between">
          <h2 className="text-sm font-semibold text-[#F8FAFC]">
            Incident Queue ({filtered.length})
          </h2>
          <span className="text-xs text-[#94A3B8]">
            Select an incident to preview or open full AI investigation
          </span>
        </div>

        <div className="space-y-3">
          {filtered.map((inc, index) => {
            const isExpanded = expandedId === inc.id
            return (
              <motion.div
                key={inc.id}
                initial={prefersReducedMotion ? false : { opacity: 0, y: 6 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.2, delay: index * 0.04 }}
                className="overflow-hidden rounded-xl border border-white/[0.07] bg-[#151E29]/75"
              >
                <div className="flex flex-wrap items-center justify-between gap-4 px-4 py-3.5">
                  <div className="min-w-0 flex-1">
                    <div className="flex flex-wrap items-center gap-2.5">
                      <span className="font-mono text-xs font-semibold text-[#3B82F6]">
                        {inc.id}
                      </span>
                      <span
                        className={cn(
                          'rounded-md border px-2 py-0.5 text-[10px] font-semibold uppercase',
                          inc.severity === 'critical'
                            ? 'border-[#EF4444]/40 bg-[#EF4444]/10 text-[#EF4444]'
                            : inc.severity === 'medium'
                              ? 'border-amber-400/35 bg-amber-400/10 text-amber-400'
                              : 'border-[#3B82F6]/35 bg-[#3B82F6]/10 text-[#3B82F6]'
                        )}
                      >
                        {inc.severity}
                      </span>
                      <span
                        className={cn(
                          'inline-flex items-center gap-1.5 rounded-full border px-2.5 py-0.5 text-[10px] font-semibold uppercase',
                          inc.status === 'resolved'
                            ? 'border-[#22C55E]/35 bg-[#22C55E]/10 text-[#22C55E]'
                            : 'border-[#EF4444]/40 bg-[#EF4444]/10 text-[#EF4444]'
                        )}
                      >
                        {inc.status}
                      </span>
                    </div>
                    <div className="mt-1.5 text-sm font-medium text-[#F8FAFC]">
                      {inc.title}
                    </div>
                    <div className="mt-1 text-xs text-[#94A3B8]">
                      Service: <span className="text-[#F8FAFC]">{inc.service}</span> ·{' '}
                      <span className="font-mono">{inc.timestamp}</span>
                    </div>
                  </div>

                  <div className="flex items-center gap-2">
                    <button
                      type="button"
                      onClick={() =>
                        setExpandedId(isExpanded ? null : inc.id)
                      }
                      className="inline-flex items-center gap-1 rounded-lg border border-white/10 bg-[#101720] px-3 py-1.5 text-xs font-medium text-[#94A3B8] hover:text-[#F8FAFC]"
                    >
                      Details
                      {isExpanded ? <ChevronUp size={14} /> : <ChevronDown size={14} />}
                    </button>

                    <Link
                      to={`/incidents/${inc.id}`}
                      className="inline-flex items-center gap-1.5 rounded-lg bg-[#3B82F6] px-3 py-1.5 text-xs font-semibold text-white transition-colors hover:bg-[#3B82F6]/90"
                    >
                      Investigate
                      <ArrowRight size={13} />
                    </Link>
                  </div>
                </div>

                {isExpanded && (
                  <div className="border-t border-white/[0.06] bg-[#101720]/90 px-4 py-3 text-xs leading-relaxed text-[#94A3B8]">
                    <div className="font-medium text-[#F8FAFC]">Incident Summary</div>
                    <p className="mt-1">{inc.summary}</p>
                  </div>
                )}
              </motion.div>
            )
          })}

          {filtered.length === 0 && (
            <div className="py-10 text-center text-sm text-[#94A3B8]">
              No incidents match the current filter.
            </div>
          )}
        </div>
      </Card>
    </DashboardLayout>
  )
}
