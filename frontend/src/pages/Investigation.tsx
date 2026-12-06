import { useRef, useState } from 'react'
import { Link, useParams } from 'react-router-dom'
import {
  Activity,
  ArrowLeft,
  CheckCircle2,
  FileCode2,
  GitCommitHorizontal,
  ScrollText,
  ShieldAlert,
  Sparkles,
  Wrench,
} from 'lucide-react'
import DashboardLayout from '../components/layout/DashboardLayout'
import { Card } from '../components/ui/Card'
import AnimatedBeam from '../components/magicui/AnimatedBeam'
import BorderBeam from '../components/magicui/BorderBeam'
import ShimmerButton from '../components/magicui/ShimmerButton'
import { useSimulation } from '../context/SimulationContext'
import { cn } from '../lib/utils'

export default function Investigation() {
  const { id } = useParams()
  const { incidents, approveRecovery } = useSimulation()
  const [recoveryStepsShown, setRecoveryStepsShown] = useState(false)

  const incident =
    incidents.find((item) => item.id === id) ?? incidents[0]

  const containerRef = useRef<HTMLDivElement>(null)
  const metricsRef = useRef<HTMLDivElement>(null)
  const logsRef = useRef<HTMLDivElement>(null)
  const commitRef = useRef<HTMLDivElement>(null)
  const aiRef = useRef<HTMLDivElement>(null)
  const rootCauseRef = useRef<HTMLDivElement>(null)

  const handleApproveRecovery = () => {
    approveRecovery(incident.id)
    setRecoveryStepsShown(true)
  }

  return (
    <DashboardLayout title={`Investigation · ${incident.id}`}>
      <div className="flex flex-wrap items-center justify-between gap-3">
        <Link
          to="/incidents"
          className="inline-flex items-center gap-1.5 text-xs font-medium text-[#94A3B8] hover:text-[#F8FAFC]"
        >
          <ArrowLeft size={14} />
          Back to Incidents
        </Link>

        <div className="flex items-center gap-2">
          <span
            className={cn(
              'rounded-md border px-2.5 py-1 text-[11px] font-semibold uppercase',
              incident.severity === 'critical'
                ? 'border-[#EF4444]/40 bg-[#EF4444]/10 text-[#EF4444]'
                : 'border-[#3B82F6]/35 bg-[#3B82F6]/10 text-[#3B82F6]'
            )}
          >
            {incident.severity}
          </span>
          <span
            className={cn(
              'rounded-full border px-3 py-1 text-[11px] font-semibold uppercase',
              incident.status === 'resolved'
                ? 'border-[#22C55E]/35 bg-[#22C55E]/10 text-[#22C55E]'
                : 'border-[#EF4444]/40 bg-[#EF4444]/10 text-[#EF4444]'
            )}
          >
            {incident.status}
          </span>
        </div>
      </div>

      {/* 1. Incident Summary */}
      <Card>
        <div className="flex items-start gap-3">
          <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg border border-[#EF4444]/30 bg-[#EF4444]/10 text-[#EF4444]">
            <ShieldAlert size={18} />
          </div>
          <div>
            <div className="text-xs font-semibold uppercase tracking-wider text-[#94A3B8]">
              Incident Summary
            </div>
            <h2 className="mt-1 text-lg font-semibold text-[#F8FAFC]">
              {incident.title}
            </h2>
            <p className="mt-2 text-sm leading-relaxed text-[#94A3B8]">
              {incident.summary}
            </p>
            <div className="mt-3 flex flex-wrap gap-4 text-xs text-[#94A3B8]">
              <span>
                Affected Service:{' '}
                <strong className="text-[#F8FAFC]">{incident.service}</strong>
              </span>
              <span>
                Detected:{' '}
                <strong className="font-mono text-[#F8FAFC]">
                  {incident.timestamp}
                </strong>
              </span>
            </div>
          </div>
        </div>
      </Card>

      {/* Evidence Correlation Graph (Magic UI AnimatedBeam) */}
      <Card>
        <div className="mb-4">
          <h3 className="text-sm font-semibold text-[#F8FAFC]">
            AI Evidence Correlation Graph
          </h3>
          <p className="text-xs text-[#94A3B8]">
            Automated causal linking between telemetry anomalies, service logs, and deployment commits
          </p>
        </div>

        <div
          ref={containerRef}
          className="relative grid grid-cols-1 items-center gap-6 rounded-xl border border-white/[0.06] bg-[#080B10] p-6 md:grid-cols-3"
        >
          <AnimatedBeam
            containerRef={containerRef}
            fromRef={metricsRef}
            toRef={aiRef}
            curvature={25}
            gradientStartColor="#EF4444"
            gradientStopColor="#3B82F6"
          />
          <AnimatedBeam
            containerRef={containerRef}
            fromRef={logsRef}
            toRef={aiRef}
            gradientStartColor="#3B82F6"
            gradientStopColor="#22C55E"
            delay={0.4}
          />
          <AnimatedBeam
            containerRef={containerRef}
            fromRef={commitRef}
            toRef={aiRef}
            curvature={-25}
            gradientStartColor="#3B82F6"
            gradientStopColor="#22C55E"
            delay={0.8}
          />
          <AnimatedBeam
            containerRef={containerRef}
            fromRef={aiRef}
            toRef={rootCauseRef}
            gradientStartColor="#3B82F6"
            gradientStopColor="#22C55E"
            delay={1.1}
          />

          {/* Left: Evidence Sources */}
          <div className="relative z-10 space-y-3">
            <div
              ref={metricsRef}
              className="flex items-center gap-2.5 rounded-lg border border-[#EF4444]/35 bg-[#101720] px-3.5 py-2.5 text-xs"
            >
              <Activity size={15} className="text-[#EF4444]" />
              <div>
                <div className="font-medium text-[#F8FAFC]">Telemetry Spike</div>
                <div className="text-[11px] text-[#94A3B8]">Latency &gt; 2,500ms</div>
              </div>
            </div>

            <div
              ref={logsRef}
              className="flex items-center gap-2.5 rounded-lg border border-white/10 bg-[#101720] px-3.5 py-2.5 text-xs"
            >
              <ScrollText size={15} className="text-[#3B82F6]" />
              <div>
                <div className="font-medium text-[#F8FAFC]">Payment Logs</div>
                <div className="text-[11px] text-[#94A3B8]">DB pool 50/50 active</div>
              </div>
            </div>

            <div
              ref={commitRef}
              className="flex items-center gap-2.5 rounded-lg border border-white/10 bg-[#101720] px-3.5 py-2.5 text-xs"
            >
              <GitCommitHorizontal size={15} className="text-[#22C55E]" />
              <div>
                <div className="font-medium text-[#F8FAFC]">
                  Commit {incident.commit?.id ?? 'N/A'}
                </div>
                <div className="text-[11px] text-[#94A3B8]">payment/database.py</div>
              </div>
            </div>
          </div>

          {/* Center: AI Engine */}
          <div className="relative z-10 flex justify-center">
            <div
              ref={aiRef}
              className="flex flex-col items-center rounded-xl border border-[#3B82F6]/40 bg-[#101720] px-5 py-4 text-center shadow-lg"
            >
              <Sparkles size={20} className="text-[#3B82F6]" />
              <div className="mt-2 text-xs font-semibold text-[#F8FAFC]">
                BlackBox AI Engine
              </div>
              <div className="mt-0.5 text-[11px] text-[#94A3B8]">
                Root-Cause Correlator
              </div>
            </div>
          </div>

          {/* Right: Diagnosis */}
          <div className="relative z-10 flex justify-center md:justify-end">
            <div
              ref={rootCauseRef}
              className="w-full max-w-xs rounded-xl border border-[#22C55E]/40 bg-[#101720] p-4 text-xs"
            >
              <div className="font-semibold text-[#22C55E]">
                Root Cause Identified
              </div>
              <div className="mt-1 text-[#F8FAFC]">
                Missing composite DB index in{' '}
                <span className="font-mono">payment/database.py</span>
              </div>
              <div className="mt-1.5 text-[11px] text-[#94A3B8]">
                Confidence: 96%
              </div>
            </div>
          </div>
        </div>
      </Card>

      {/* 2. Root Cause & 3. Evidence */}
      <div className="grid grid-cols-1 gap-4 lg:grid-cols-2">
        <Card className="overflow-hidden">
          <BorderBeam colorFrom="#3B82F6" colorTo="#22C55E" duration={8} />
          <div className="flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-[#3B82F6]">
            <Sparkles size={14} />
            Root Cause Analysis
          </div>
          <p className="mt-3 text-sm leading-relaxed text-[#F8FAFC]">
            {incident.rootCause}
          </p>
        </Card>

        <Card>
          <div className="flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-[#94A3B8]">
            <ScrollText size={14} />
            Supporting Log Evidence
          </div>
          <div className="mt-3 space-y-2">
            {incident.logs.map((log, idx) => (
              <div
                key={`${log.timestamp}-${idx}`}
                className="rounded-lg border border-white/[0.06] bg-[#151E29] px-3 py-2 text-xs"
              >
                <div className="flex items-center justify-between">
                  <span className="font-mono text-[#94A3B8]">{log.timestamp}</span>
                  <span
                    className={cn(
                      'font-mono text-[10px] font-semibold',
                      log.level === 'CRITICAL' || log.level === 'ERROR'
                        ? 'text-[#EF4444]'
                        : log.level === 'WARNING'
                          ? 'text-amber-400'
                          : 'text-[#22C55E]'
                    )}
                  >
                    {log.level}
                  </span>
                </div>
                <div className="mt-1 text-[#F8FAFC]">{log.message}</div>
              </div>
            ))}
          </div>
        </Card>
      </div>

      {/* 4. Suspicious Commit */}
      {incident.commit && (
        <Card>
          <div className="flex flex-wrap items-center justify-between gap-3">
            <div className="flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-[#94A3B8]">
              <GitCommitHorizontal size={15} className="text-[#3B82F6]" />
              Suspicious Commit
            </div>
            <span className="rounded-md border border-white/10 bg-[#151E29] px-2.5 py-1 font-mono text-xs text-[#F8FAFC]">
              {incident.commit.id}
            </span>
          </div>

          <div className="mt-3 flex flex-wrap gap-5 text-xs text-[#94A3B8]">
            <span>
              Message:{' '}
              <strong className="text-[#F8FAFC]">{incident.commit.message}</strong>
            </span>
            <span>
              Author:{' '}
              <strong className="text-[#F8FAFC]">{incident.commit.author}</strong>
            </span>
            <span>
              Time:{' '}
              <strong className="font-mono text-[#F8FAFC]">
                {incident.commit.timestamp}
              </strong>
            </span>
          </div>

          <div className="mt-3 flex flex-wrap gap-2">
            {incident.commit.files.map((file) => (
              <span
                key={file}
                className="inline-flex items-center gap-1.5 rounded-md border border-white/10 bg-[#151E29] px-2.5 py-1 font-mono text-[11px] text-[#94A3B8]"
              >
                <FileCode2 size={12} className="text-[#3B82F6]" />
                {file}
              </span>
            ))}
          </div>

          <div className="mt-4 grid grid-cols-1 gap-3 md:grid-cols-2">
            <div className="rounded-lg border border-[#22C55E]/25 bg-[#080B10] p-3">
              <div className="mb-1.5 text-[11px] font-semibold text-[#22C55E]">
                Previous Index Query
              </div>
              <pre className="overflow-x-auto font-mono text-[11px] leading-relaxed text-[#94A3B8]">
                {incident.commit.diffBefore}
              </pre>
            </div>
            <div className="rounded-lg border border-[#EF4444]/30 bg-[#080B10] p-3">
              <div className="mb-1.5 text-[11px] font-semibold text-[#EF4444]">
                Deployed Change ({incident.commit.id})
              </div>
              <pre className="overflow-x-auto font-mono text-[11px] leading-relaxed text-[#F8FAFC]">
                {incident.commit.diffAfter}
              </pre>
            </div>
          </div>
        </Card>
      )}

      {/* 5. Recommended Action & 6. Recovery */}
      <Card>
        <div className="flex flex-col justify-between gap-5 md:flex-row md:items-center">
          <div>
            <div className="flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-[#22C55E]">
              <Wrench size={14} />
              Recommended Remediation
            </div>
            <p className="mt-2 max-w-3xl text-sm leading-relaxed text-[#F8FAFC]">
              {incident.recommendedAction}
            </p>
          </div>

          <div className="shrink-0">
            {incident.status !== 'resolved' ? (
              <ShimmerButton onClick={handleApproveRecovery}>
                <CheckCircle2 size={16} />
                Approve &amp; Execute Recovery
              </ShimmerButton>
            ) : (
              <div className="inline-flex items-center gap-2 rounded-lg border border-[#22C55E]/35 bg-[#22C55E]/10 px-4 py-2.5 text-xs font-semibold text-[#22C55E]">
                <CheckCircle2 size={15} />
                Recovery Verified · Incident Resolved
              </div>
            )}
          </div>
        </div>

        {recoveryStepsShown && (
          <div className="mt-4 rounded-lg border border-[#22C55E]/25 bg-[#151E29] p-4 text-xs text-[#94A3B8]">
            <div className="font-semibold text-[#22C55E]">
              Simulated Recovery Completed
            </div>
            <ul className="mt-2 list-disc space-y-1 pl-4">
              <li>Rolled back commit a3f9c21 on Payment Service.</li>
              <li>Restored composite index on transactions(status, created_at).</li>
              <li>Database connection pool stabilized at 24% utilization; p95 latency 142ms.</li>
            </ul>
          </div>
        )}
      </Card>
    </DashboardLayout>
  )
}
