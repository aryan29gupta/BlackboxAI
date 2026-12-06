import { useMemo, useState } from 'react'
import {
  Area,
  AreaChart,
  CartesianGrid,
  ReferenceDot,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from 'recharts'
import DashboardLayout from '../components/layout/DashboardLayout'
import { Card } from '../components/ui/Card'
import { useSimulation } from '../context/SimulationContext'
import { cn } from '../lib/utils'

type MetricFilter = 'all' | 'latency' | 'errorRate' | 'cpu' | 'memory'
type TimeRange = '15m' | '30m' | '1h' | '6h'

export default function Monitoring() {
  const { telemetry, services, simulationActive } = useSimulation()
  const [selectedService, setSelectedService] = useState<string>('All Services')
  const [metricFilter, setMetricFilter] = useState<MetricFilter>('all')
  const [timeRange, setTimeRange] = useState<TimeRange>('30m')

  const filteredData = useMemo(() => {
    const sliceCount = timeRange === '15m' ? 6 : timeRange === '30m' ? 12 : telemetry.length
    const base = telemetry.slice(-sliceCount)

    // Subtle per-service scaling so service filtering reflects realistic differences
    const multiplier =
      selectedService === 'Inventory Service'
        ? 0.65
        : selectedService === 'User Service'
          ? 0.55
          : 1

    if (multiplier === 1) return base
    return base.map((p) => ({
      ...p,
      latency: Math.round(p.latency * multiplier),
      errorRate: Number((p.errorRate * (simulationActive ? 0.15 : 0.7)).toFixed(2)),
      cpu: Number((p.cpu * 0.85).toFixed(1)),
      memory: Number((p.memory * 0.9).toFixed(1)),
      isAnomaly: false,
    }))
  }, [telemetry, timeRange, selectedService, simulationActive])

  const anomalyPoints = filteredData.filter((d) => d.isAnomaly)

  const charts: {
    key: Exclude<MetricFilter, 'all'>
    title: string
    unit: string
    color: string
  }[] = [
    { key: 'latency', title: 'Response Latency', unit: 'ms', color: '#3B82F6' },
    { key: 'errorRate', title: 'Error Rate', unit: '%', color: '#EF4444' },
    { key: 'cpu', title: 'CPU Utilization', unit: '%', color: '#22C55E' },
    { key: 'memory', title: 'Memory Utilization', unit: '%', color: '#3B82F6' },
  ]

  const visibleCharts =
    metricFilter === 'all' ? charts : charts.filter((c) => c.key === metricFilter)

  return (
    <DashboardLayout title="Monitoring">
      {/* Filter Controls */}
      <Card>
        <div className="flex flex-wrap items-center justify-between gap-4">
          <div className="flex flex-wrap items-center gap-3">
            <div>
              <label className="mb-1 block text-[11px] uppercase tracking-wider text-[#94A3B8]">
                Service
              </label>
              <select
                value={selectedService}
                onChange={(e) => setSelectedService(e.target.value)}
                className="rounded-lg border border-white/10 bg-[#151E29] px-3 py-1.5 text-xs text-[#F8FAFC] outline-none focus:border-[#3B82F6]"
              >
                <option>All Services</option>
                {services.map((s) => (
                  <option key={s.id} value={s.name}>
                    {s.name}
                  </option>
                ))}
              </select>
            </div>

            <div>
              <label className="mb-1 block text-[11px] uppercase tracking-wider text-[#94A3B8]">
                Metric Focus
              </label>
              <select
                value={metricFilter}
                onChange={(e) => setMetricFilter(e.target.value as MetricFilter)}
                className="rounded-lg border border-white/10 bg-[#151E29] px-3 py-1.5 text-xs text-[#F8FAFC] outline-none focus:border-[#3B82F6]"
              >
                <option value="all">All Metrics</option>
                <option value="latency">Latency (ms)</option>
                <option value="errorRate">Error Rate (%)</option>
                <option value="cpu">CPU Usage (%)</option>
                <option value="memory">Memory Usage (%)</option>
              </select>
            </div>
          </div>

          <div>
            <span className="mb-1 block text-[11px] uppercase tracking-wider text-[#94A3B8]">
              Time Range
            </span>
            <div className="inline-flex rounded-lg border border-white/10 bg-[#151E29] p-0.5">
              {(['15m', '30m', '1h', '6h'] as TimeRange[]).map((range) => (
                <button
                  key={range}
                  type="button"
                  onClick={() => setTimeRange(range)}
                  className={cn(
                    'rounded-md px-2.5 py-1 text-xs font-medium transition-colors',
                    timeRange === range
                      ? 'bg-[#3B82F6] text-white'
                      : 'text-[#94A3B8] hover:text-[#F8FAFC]'
                  )}
                >
                  {range}
                </button>
              ))}
            </div>
          </div>
        </div>
      </Card>

      {/* Large Telemetry Charts with Anomaly Markers */}
      <div
        className={cn(
          'grid grid-cols-1 gap-4',
          visibleCharts.length > 1 && 'lg:grid-cols-2'
        )}
      >
        {visibleCharts.map((chart) => (
          <Card key={chart.key}>
            <div className="mb-4 flex items-center justify-between">
              <div>
                <h2 className="text-sm font-semibold text-[#F8FAFC]">
                  {chart.title} ({chart.unit})
                </h2>
                <p className="text-xs text-[#94A3B8]">
                  {selectedService} · Window: {timeRange}
                </p>
              </div>
              {anomalyPoints.length > 0 && (
                <span className="rounded-full border border-[#EF4444]/40 bg-[#EF4444]/10 px-2.5 py-0.5 text-[11px] font-medium text-[#EF4444]">
                  {anomalyPoints.length} Anomaly Markers
                </span>
              )}
            </div>

            <div className="h-72">
              <ResponsiveContainer width="100%" height="100%">
                <AreaChart data={filteredData}>
                  <CartesianGrid stroke="rgba(148,163,184,0.08)" strokeDasharray="3 3" />
                  <XAxis dataKey="time" stroke="#94A3B8" fontSize={11} tickLine={false} />
                  <YAxis stroke="#94A3B8" fontSize={11} tickLine={false} />
                  <Tooltip
                    contentStyle={{
                      backgroundColor: '#101720',
                      border: '1px solid rgba(255,255,255,0.1)',
                      borderRadius: '8px',
                      fontSize: '12px',
                      color: '#F8FAFC',
                    }}
                  />
                  <Area
                    type="monotone"
                    dataKey={chart.key}
                    name={`${chart.title} (${chart.unit})`}
                    stroke={chart.color}
                    fill={`${chart.color}22`}
                    strokeWidth={2.2}
                  />
                  {anomalyPoints.map((pt) => (
                    <ReferenceDot
                      key={`${chart.key}-${pt.time}`}
                      x={pt.time}
                      y={pt[chart.key]}
                      r={5}
                      fill="#EF4444"
                      stroke="#F8FAFC"
                      strokeWidth={1.5}
                    />
                  ))}
                </AreaChart>
              </ResponsiveContainer>
            </div>
          </Card>
        ))}
      </div>

      {/* Service-Level Monitoring Table */}
      <Card>
        <h2 className="mb-4 text-sm font-semibold text-[#F8FAFC]">
          Service-Level Monitoring
        </h2>
        <div className="overflow-x-auto">
          <table className="w-full text-left text-xs sm:text-sm">
            <thead>
              <tr className="border-b border-white/[0.06] text-[11px] uppercase tracking-wider text-[#94A3B8]">
                <th className="pb-3 pr-4 font-medium">Service</th>
                <th className="pb-3 pr-4 font-medium">Status</th>
                <th className="pb-3 pr-4 font-medium">Uptime</th>
                <th className="pb-3 pr-4 font-medium">Latency p95</th>
                <th className="pb-3 pr-4 font-medium">Error Rate</th>
                <th className="pb-3 pr-4 font-medium">CPU</th>
                <th className="pb-3 font-medium">Memory</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-white/[0.05]">
              {services.map((svc) => (
                <tr key={svc.id} className="hover:bg-[#151E29]/60">
                  <td className="py-3 pr-4 font-medium text-[#F8FAFC]">{svc.name}</td>
                  <td className="py-3 pr-4">
                    <span
                      className={cn(
                        'inline-flex rounded-full border px-2 py-0.5 text-[11px] font-semibold uppercase',
                        svc.status === 'healthy'
                          ? 'border-[#22C55E]/35 bg-[#22C55E]/10 text-[#22C55E]'
                          : 'border-[#EF4444]/40 bg-[#EF4444]/10 text-[#EF4444]'
                      )}
                    >
                      {svc.status}
                    </span>
                  </td>
                  <td className="py-3 pr-4 font-mono text-[#94A3B8]">{svc.uptime}</td>
                  <td className="py-3 pr-4 font-mono text-[#F8FAFC]">{svc.latencyMs}ms</td>
                  <td className="py-3 pr-4 font-mono text-[#F8FAFC]">{svc.errorRate}%</td>
                  <td className="py-3 pr-4 font-mono text-[#F8FAFC]">{svc.cpu}%</td>
                  <td className="py-3 font-mono text-[#F8FAFC]">{svc.memory}%</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </Card>
    </DashboardLayout>
  )
}
