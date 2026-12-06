import { NavLink, Link } from 'react-router-dom'
import {
  LayoutDashboard,
  Activity,
  AlertTriangle,
  Home,
  SearchCheck,
  PanelLeftClose,
  PanelLeftOpen,
  X,
} from 'lucide-react'
import { cn } from '../../lib/utils'
import { useSimulation } from '../../context/SimulationContext'

const links = [
  { to: '/', label: 'Home', icon: Home },
  { to: '/dashboard', label: 'Dashboard', icon: LayoutDashboard },
  { to: '/monitoring', label: 'Monitoring', icon: Activity },
  { to: '/incidents', label: 'Incidents', icon: AlertTriangle },
  { to: '/incidents/INC-1042', label: 'Investigation', icon: SearchCheck },
]

interface SidebarProps {
  collapsed: boolean
  onToggleCollapse: () => void
  mobileOpen: boolean
  onCloseMobile: () => void
}

export default function Sidebar({
  collapsed,
  onToggleCollapse,
  mobileOpen,
  onCloseMobile,
}: SidebarProps) {
  const { simulationActive } = useSimulation()

  return (
    <>
      {mobileOpen && (
        <div
          onClick={onCloseMobile}
          className="fixed inset-0 z-40 bg-black/60 backdrop-blur-xs lg:hidden"
        />
      )}

      <aside
        className={cn(
          'fixed inset-y-0 left-0 z-50 flex flex-col border-r border-white/[0.06] bg-[#101720] transition-all duration-200 lg:static lg:translate-x-0',
          collapsed ? 'w-[72px]' : 'w-60',
          mobileOpen ? 'translate-x-0' : '-translate-x-full'
        )}
      >
        {/* Brand */}
        <div className="flex h-14 items-center justify-between border-b border-white/[0.06] px-4">
          <Link to="/" className="flex items-center gap-2.5 overflow-hidden">
            <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg border border-[#22C55E]/30 bg-[#151E29]">
              <div className="h-3.5 w-3.5 rounded-xs bg-[#22C55E]" />
            </div>
            {!collapsed && (
              <div className="truncate">
                <div className="text-sm font-semibold tracking-tight text-[#F8FAFC]">
                  BlackBox
                </div>
                <div className="text-[10px] text-[#94A3B8]">AI SRE Platform</div>
              </div>
            )}
          </Link>

          <button
            type="button"
            onClick={onToggleCollapse}
            aria-label="Toggle sidebar"
            className="hidden rounded-md p-1.5 text-[#94A3B8] hover:bg-[#151E29] hover:text-[#F8FAFC] lg:inline-flex"
          >
            {collapsed ? <PanelLeftOpen size={16} /> : <PanelLeftClose size={16} />}
          </button>

          <button
            type="button"
            onClick={onCloseMobile}
            aria-label="Close navigation"
            className="rounded-md p-1.5 text-[#94A3B8] hover:bg-[#151E29] hover:text-[#F8FAFC] lg:hidden"
          >
            <X size={16} />
          </button>
        </div>

        {/* Navigation */}
        <nav className="flex-1 space-y-1 p-3">
          {links.map(({ to, label, icon: Icon }) => (
            <NavLink
              key={to}
              to={to}
              end={to === '/' || to === '/incidents'}
              onClick={onCloseMobile}
              className={({ isActive }) =>
                cn(
                  'flex items-center gap-3 rounded-lg px-3 py-2.5 text-sm font-medium transition-colors',
                  isActive
                    ? 'border border-white/[0.08] bg-[#151E29] text-[#F8FAFC]'
                    : 'border border-transparent text-[#94A3B8] hover:bg-[#151E29]/60 hover:text-[#F8FAFC]',
                  collapsed && 'justify-center px-2'
                )
              }
            >
              <Icon size={17} className="shrink-0" />
              {!collapsed && <span className="truncate">{label}</span>}
              {!collapsed && label === 'Incidents' && simulationActive && (
                <span className="ml-auto h-2 w-2 rounded-full bg-[#EF4444]" />
              )}
            </NavLink>
          ))}
        </nav>

        {/* Footer badge */}
        {!collapsed && (
          <div className="border-t border-white/[0.06] p-4">
            <div className="rounded-lg border border-white/[0.06] bg-[#151E29] p-3">
              <div className="flex items-center justify-between text-xs">
                <span className="text-[#94A3B8]">Cluster</span>
                <span className="font-mono text-[#F8FAFC]">prod-us-east-1</span>
              </div>
              <div className="mt-1.5 flex items-center gap-1.5 text-[11px] text-[#94A3B8]">
                <span
                  className={cn(
                    'h-1.5 w-1.5 rounded-full',
                    simulationActive ? 'bg-[#EF4444]' : 'bg-[#22C55E]'
                  )}
                />
                {simulationActive ? 'Anomaly detected' : 'Telemetry nominal'}
              </div>
            </div>
          </div>
        )}
      </aside>
    </>
  )
}
