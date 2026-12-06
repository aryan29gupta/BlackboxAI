import { Link } from 'react-router-dom'
import {
  Activity,
  AlertOctagon,
  ArrowUpRight,
  Cpu,
  Gauge,
  HardDrive,
  Server,
} from 'lucide-react'
import {
  CartesianGrid,
  Line,
  LineChart,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from 'recharts'
import DashboardLayout from '../components/layout/DashboardLayout'
import { Card, MetricCard } from '../components/ui/Card'
import { useSimulation } from '../context/SimulationContext'
import { cn } from '../lib/utils'

export default function Dashboard() {
  const { simulationActive, services, telemetry, incidents } = useSimulation()

  const latest = telemetry[telemetry.length - 1]
  const avgLatency =
    telemetry.reduce((acc, p) => acc + p.latency, 0) / telemetry.length
  const avgErrorRate =
    telemetry.reduce((acc, p) => acc + p.errorRate, 0) / telemetry.length
  const avgCpu = telemetry.reduce((acc, p) => acc + p.cpu, 0) / telemetry.length
  const avgMemory =
    telemetry.reduce((acc, p) => acc + p.memory, 0) / telemetry.length

  return (
    <DashboardLayout title="Dashboard">
      {/* Top 4 Metric Cards */}
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
        <MetricCard
          label="Latency (Avg)"
          numericValue={simulationActive ? latest.latency : Math.round(avgLatency)}
          suffix=" ms"
          delta={simulationActive ? '+1,840 ms spike' : 'Baseline nominal'}
          status={simulationActive ? 'critical' : 'ok'}
          icon={Gauge}
        />
        <MetricCard
          label="Error Rate"
          numericValue={simulationActive ? latest.errorRate : avgErrorRate}
          decimals={2}
          suffix="%"
          delta={simulationActive ? 'SLA threshold breached' : 'Within 1.0% SLO'}
          status={simulationActive ? 'critical' : 'ok'}
          icon={AlertOctagon}
        />
        <MetricCard
          label="CPU Usage"
          numericValue={simulationActive ? latest.cpu : avgCpu}
          decimals={1}
          suffix="%"
          delta={simulationActive ? 'High saturation' : 'Optimal load'}
          status={simulationActive ? 'warn' : 'ok'}
          icon={Cpu}
        />
        <MetricCard
          label="Memory Usage"
          numericValue={simulationActive ? latest.memory : avgMemory}
          decimals={1}
          suffix="%"
          delta={simulationActive ? 'Pool pressure elevated' : 'Healthy headroom'}
          status={simulationActive ? 'warn' : 'ok'}
          icon={HardDrive}
        />
      </div>

      {/* Three Service Status Cards */}
      <div>
        <div className="mb-3 flex items-center justify-between">
          <h2 className="text-sm font-semibold text-[#F8FAFC]">Service Health</h2>
          <Link
            to="/monitoring"
            className="inline-flex items-center gap-1 text-xs font-medium text-[#3B82F6] hover:underline"
          >
            Deep Telemetry <ArrowUpRight size={13} />
          </Link>
        </div>

        <div className="grid grid-cols-1 gap-4 md:grid-cols-3">
          {services.map((svc) => {
            const isHealthy = svc.status === 'healthy'
            return (
              <Card
                key={svc.id}
                className={cn(
                  'transition-colors duration-200',
                  !isHealthy && 'border-[#EF4444]/40'
                )}
              >
                <div className="flex items-start justify-between gap-2">
                  <div className="flex items-center gap-2.5">
                    <div className="flex h-9 w-9 items-center justify-center rounded-lg border border-white/[0.08] bg-[#151E29]">
                      <Server
                        size={16}
                        className={isHealthy ? 'text-[#22C55E]' : 'text-[#EF4444]'}
                      />
                    </div>
                    <div>
                      <div className="text-sm font-semibold text-[#F8FAFC]">
                        {svc.name}
                      </div>
                      <div className="font-mono text-[11px] text-[#94A3B8]">
                        {svc.region} · {svc.version}
                      </div>
                    </div>
                  </div>
                  <span
                    className={cn(
                      'inline-flex items-center gap-1.5 rounded-full border px-2.5 py-0.5 text-[11px] font-semibold uppercase',
                      isHealthy
                        ? 'border-[#22C55E]/35 bg-[#22C55E]/10 text-[#22C55E]'
                        : 'border-[#EF4444]/40 bg-[#EF4444]/10 text-[#EF4444]'
                    )}
                  >
                    <span
                      className={cn(
                        'h-1.5 w-1.5 rounded-full',
                        isHealthy ? 'bg-[#22C55E]' : 'bg-[#EF4444]'
                      )}
                    />
                    {svc.status}
                  </span>
                </div>

                <div className="mt-4 grid grid-cols-3 gap-2 border-t border-white/[0.06] pt-3 text-xs">
                  <div>
                    <div className="text-[#94A3B8]">Latency</div>
                    <div className="mt-0.5 font-mono font-medium text-[#F8FAFC]">
                      {svc.latencyMs}ms
                    </div>
                  </div>
                  <div>
                    <div className="text-[#94A3B8]">Error Rate</div>
                    <div className="mt-0.5 font-mono font-medium text-[#F8FAFC]">
                      {svc.errorRate}%
                    </div>
                  </div>
                  <div>
                    <div className="text-[#94A3B8]">CPU</div>
                    <div className="mt-0.5 font-mono font-medium text-[#F8FAFC]">
                      {svc.cpu}%
                    </div>
                  </div>
                </div>
              </Card>
            )
          })}
        </div>
      </div>

      {/* Recharts Telemetry Charts */}
      <div className="grid grid-cols-1 gap-4 lg:grid-cols-2">
        <Card>
          <div className="mb-4 flex items-center justify-between">
            <div>
              <div className="text-sm font-semibold text-[#F8FAFC]">
                Latency &amp; Error Rate
              </div>
              <div className="text-xs text-[#94A3B8]">
                Payment cluster p95 latency (ms) vs error percentage
              </div>
            </div>
            <Activity size={16} className="text-[#3B82F6]" />
          </div>
          <div className="h-64">
            <ResponsiveContainer width="100%" height="100%">
              <LineChart data={telemetry}>
                <CartesianGrid stroke="rgba(148,163,184,0.08)" strokeDasharray="3 3" />
                <XAxis dataKey="time" stroke="#94A3B8" fontSize={11} tickLine={false} />
                <YAxis yAxisId="left" stroke="#94A3B8" fontSize={11} tickLine={false} />
                <YAxis
                  yAxisId="right"
                  orientation="right"
                  stroke="#94A3B8"
                  fontSize={11}
                  tickLine={false}
                />
                <Tooltip
                  contentStyle={{
                    backgroundColor: '#101720',
                    border: '1px solid rgba(255,255,255,0.1)',
                    borderRadius: '8px',
                    fontSize: '12px',
                    color: '#F8FAFC',
                  }}
                />
                <Line
                  yAxisId="left"
                  type="monotone"
                  dataKey="latency"
                  name="Latency (ms)"
                  stroke="#3B82F6"
                  strokeWidth={2.2}
                  dot={false}
                />
                <Line
                  yAxisId="right"
                  type="monotone"
                  dataKey="errorRate"
                  name="Error Rate (%)"
                  stroke="#EF4444"
                  strokeWidth={2.2}
                  dot={false}
                />
              </LineChart>
            </ResponsiveContainer>
          </div>
        </Card>

        <Card>
          <div className="mb-4 flex items-center justify-between">
            <div>
              <div className="text-sm font-semibold text-[#F8FAFC]">
                CPU &amp; Memory Utilization
              </div>
              <div className="text-xs text-[#94A3B8]">
                Compute saturation across worker nodes (%)
              </div>
            </div>
            <Cpu size={16} className="text-[#22C55E]" />
          </div>
          <div className="h-64">
            <ResponsiveContainer width="100%" height="100%">
              <LineChart data={telemetry}>
                <CartesianGrid stroke="rgba(148,163,184,0.08)" strokeDasharray="3 3" />
                <XAxis dataKey="time" stroke="#94A3B8" fontSize={11} tickLine={false} />
                <YAxis
                  stroke="#94A3B8"
                  fontSize={11}
                  domain={[0, 100]}
                  tickLine={false}
                />
                <Tooltip
                  contentStyle={{
                    backgroundColor: '#101720',
                    border: '1px solid rgba(255,255,255,0.1)',
                    borderRadius: '8px',
                    fontSize: '12px',
                    color: '#F8FAFC',
                  }}
                />
                <Line
                  type="monotone"
                  dataKey="cpu"
                  name="CPU (%)"
                  stroke="#22C55E"
                  strokeWidth={2.2}
                  dot={false}
                />
                <Line
                  type="monotone"
                  dataKey="memory"
                  name="Memory (%)"
                  stroke="#3B82F6"
                  strokeWidth={2.2}
                  dot={false}
                />
              </LineChart>
            </ResponsiveContainer>
          </div>
        </Card>
      </div>

      {/* Recent Incidents Table */}
      <Card>
        <div className="mb-4 flex items-center justify-between">
          <div>
            <h2 className="text-sm font-semibold text-[#F8FAFC]">Recent Incidents</h2>
            <p className="text-xs text-[#94A3B8]">
              Click any incident to inspect AI root-cause evidence and recovery actions
            </p>
          </div>
          <Link
            to="/incidents"
            className="text-xs font-medium text-[#3B82F6] hover:underline"
          >
            View All
          </Link>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full text-left text-sm">
            <thead>
              <tr className="border-b border-white/[0.06] text-[11px] uppercase tracking-wider text-[#94A3B8]">
                <th className="pb-3 pr-4 font-medium">Incident ID</th>
                <th className="pb-3 pr-4 font-medium">Title</th>
                <th className="pb-3 pr-4 font-medium">Affected Service</th>
                <th className="pb-3 pr-4 font-medium">Severity</th>
                <th className="pb-3 pr-4 font-medium">Timestamp</th>
                <th className="pb-3 font-medium">Status</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-white/[0.05]">
              {incidents.map((inc) => (
                <tr
                  key={inc.id}
                  className="transition-colors hover:bg-[#151E29]/70"
                >
                  <td className="py-3 pr-4 font-mono text-xs font-semibold text-[#3B82F6]">
                    <Link to={`/incidents/${inc.id}`} className="hover:underline">
                      {inc.id}
                    </Link>
                  </td>
                  <td className="py-3 pr-4 text-xs font-medium text-[#F8FAFC] sm:text-sm">
                    <Link to={`/incidents/${inc.id}`} className="hover:text-[#22C55E]">
                      {inc.title}
                    </Link>
                  </td>
                  <td className="py-3 pr-4 text-xs text-[#94A3B8]">{inc.service}</td>
                  <td className="py-3 pr-4">
                    <span
                      className={cn(
                        'inline-flex rounded-md border px-2 py-0.5 text-[11px] font-semibold uppercase',
                        inc.severity === 'critical'
                          ? 'border-[#EF4444]/40 bg-[#EF4444]/10 text-[#EF4444]'
                          : inc.severity === 'medium'
                            ? 'border-amber-400/35 bg-amber-400/10 text-amber-400'
                            : 'border-[#3B82F6]/35 bg-[#3B82F6]/10 text-[#3B82F6]'
                      )}
                    >
                      {inc.severity}
                    </span>
                  </td>
                  <td className="py-3 pr-4 font-mono text-xs text-[#94A3B8]">
                    {inc.timestamp}
                  </td>
                  <td className="py-3">
                    <span
                      className={cn(
                        'inline-flex items-center gap-1.5 text-xs font-medium capitalize',
                        inc.status === 'resolved' ? 'text-[#22C55E]' : 'text-[#EF4444]'
                      )}
                    >
                      <span
                        className={cn(
                          'h-1.5 w-1.5 rounded-full',
                          inc.status === 'resolved' ? 'bg-[#22C55E]' : 'bg-[#EF4444]'
                        )}
                      />
                      {inc.status}
                    </span>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </Card>
    </DashboardLayout>
  )
}
