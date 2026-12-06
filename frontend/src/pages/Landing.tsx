import { motion, useReducedMotion } from 'framer-motion'
import { Link, useNavigate } from 'react-router-dom'
import {
  Activity,
  ArrowRight,
  Cpu,
  GitCommitHorizontal,
  Play,
  Radar,
  ShieldCheck,
  Sparkles,
  Terminal,
  Zap,
} from 'lucide-react'
import heroWaveImg from '../../images/image copy 3.png'
import networkMeshImg from '../../images/image copy 2.png'
import Particles from '../components/reactbits/Particles'
import SpotlightCard from '../components/reactbits/SpotlightCard'
import BlurText from '../components/reactbits/BlurText'
import GridPattern from '../components/magicui/GridPattern'
import BorderBeam from '../components/magicui/BorderBeam'
import ShimmerButton from '../components/magicui/ShimmerButton'

const FEATURES = [
  {
    title: 'Real-Time Monitoring',
    description:
      'Stream service latency, error rate, CPU, and memory telemetry across distributed microservices with sub-second visibility.',
    icon: Activity,
    accent: 'text-[#3B82F6]',
    spotlight: 'rgba(59, 130, 246, 0.16)',
  },
  {
    title: 'Anomaly Detection',
    description:
      'Detect multi-metric deviations and latency spikes automatically before cascading database timeouts impact checkout.',
    icon: Radar,
    accent: 'text-[#22C55E]',
    spotlight: 'rgba(34, 197, 94, 0.16)',
  },
  {
    title: 'AI-Powered Investigation',
    description:
      'Correlate anomalous telemetry windows with structured application logs and recent code commits to pinpoint root cause.',
    icon: Sparkles,
    accent: 'text-[#3B82F6]',
    spotlight: 'rgba(59, 130, 246, 0.16)',
  },
  {
    title: 'Intelligent Recovery',
    description:
      'Review evidence-backed remediation plans and approve safe rollback or service recovery actions with one click.',
    icon: ShieldCheck,
    accent: 'text-[#22C55E]',
    spotlight: 'rgba(34, 197, 94, 0.16)',
  },
]

const HOW_IT_WORKS = [
  {
    step: '01',
    title: 'Ingest & Detect',
    desc: 'BlackBox continuously evaluates latency, error rate, CPU, and memory baselines across Payment, Inventory, and User services.',
    icon: Cpu,
  },
  {
    step: '02',
    title: 'Correlate Evidence',
    desc: 'When an anomaly fires, BlackBox aligns timestamped logs and recent deployments such as commit a3f9c21 into a unified timeline.',
    icon: GitCommitHorizontal,
  },
  {
    step: '03',
    title: 'Explain & Recover',
    desc: 'AI generates a human-readable root cause summary and recommended fix so engineers can approve recovery in seconds.',
    icon: Zap,
  },
]

const CAPABILITIES = [
  'Unified service health cards for Payment, Inventory & User services',
  'Interactive Recharts telemetry with anomaly markers',
  'Commit-to-incident diff inspection for rapid triage',
  'Structured log correlation & connection-pool diagnostics',
  'Human-in-the-loop recovery approval workflow',
  'Lightweight, low-overhead dark SRE console',
]

export default function Landing() {
  const navigate = useNavigate()
  const prefersReducedMotion = useReducedMotion()

  return (
    <div className="relative min-h-screen overflow-x-hidden bg-[#080B10] text-[#F8FAFC]">
      {/* Top Navbar */}
      <header className="sticky top-0 z-30 border-b border-white/[0.06] bg-[#080B10]/85 backdrop-blur-md">
        <div className="mx-auto flex max-w-7xl items-center justify-between px-6 py-4">
          <Link to="/" className="flex items-center gap-2.5">
            <div className="flex h-8 w-8 items-center justify-center rounded-lg border border-[#22C55E]/35 bg-[#101720]">
              <div className="h-3.5 w-3.5 rounded-xs bg-[#22C55E]" />
            </div>
            <span className="text-base font-semibold tracking-tight text-[#F8FAFC]">
              BlackBox
            </span>
          </Link>

          <nav className="hidden items-center gap-7 text-sm text-[#94A3B8] md:flex">
            <a href="#features" className="transition-colors hover:text-[#F8FAFC]">
              Features
            </a>
            <a href="#how" className="transition-colors hover:text-[#F8FAFC]">
              How It Works
            </a>
            <a href="#workflow" className="transition-colors hover:text-[#F8FAFC]">
              Workflow
            </a>
            <Link to="/monitoring" className="transition-colors hover:text-[#F8FAFC]">
              Monitoring
            </Link>
          </nav>

          <div className="flex items-center gap-3">
            <Link
              to="/incidents"
              className="hidden text-sm text-[#94A3B8] transition-colors hover:text-[#F8FAFC] sm:inline-block"
            >
              Incidents
            </Link>
            <ShimmerButton onClick={() => navigate('/dashboard')} className="px-4 py-2 text-xs">
              Explore Dashboard
              <ArrowRight size={14} />
            </ShimmerButton>
          </div>
        </div>
      </header>

      {/* Hero Section */}
      <section className="relative overflow-hidden border-b border-white/[0.06]">
        {/* Existing hero wave image blended cleanly */}
        <img
          src={heroWaveImg}
          alt="BlackBox telemetry wave visualization"
          className="pointer-events-none absolute inset-0 h-full w-full object-cover opacity-25 mix-blend-screen"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 bg-gradient-to-b from-[#080B10]/70 via-[#080B10]/60 to-[#080B10]"
        />
        <GridPattern width={56} height={56} className="opacity-70" />
        <Particles quantity={40} />

        <div className="relative z-10 mx-auto max-w-6xl px-6 pb-20 pt-20 text-center md:pt-28">
          <motion.div
            initial={prefersReducedMotion ? false : { opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.45 }}
            className="mx-auto mb-6 inline-flex items-center gap-2 rounded-full border border-[#3B82F6]/30 bg-[#101720]/90 px-3.5 py-1.5 text-xs font-medium text-[#94A3B8]"
          >
            <span className="h-2 w-2 rounded-full bg-[#22C55E]" />
            AI-Powered Incident Detection &amp; Root Cause Analysis
          </motion.div>

          <h1 className="mx-auto max-w-4xl text-4xl font-bold tracking-tight text-[#F8FAFC] sm:text-5xl md:text-6xl">
            <BlurText text="Know What Broke. Understand Why." />
          </h1>

          <motion.p
            initial={prefersReducedMotion ? false : { opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2, duration: 0.5 }}
            className="mx-auto mt-6 max-w-2xl text-base leading-relaxed text-[#94A3B8] sm:text-lg"
          >
            BlackBox is an AI-powered incident detection and root-cause investigation platform for modern SRE teams. It correlates real-time telemetry, service logs, and deployment commits to explain failures and guide recovery in seconds.
          </motion.p>

          <motion.div
            initial={prefersReducedMotion ? false : { opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.3, duration: 0.45 }}
            className="mt-9 flex flex-wrap items-center justify-center gap-4"
          >
            <ShimmerButton onClick={() => navigate('/dashboard')}>
              Explore Dashboard
              <ArrowRight size={16} />
            </ShimmerButton>
            <a
              href="#how"
              className="inline-flex items-center gap-2 rounded-lg border border-white/10 bg-[#101720]/90 px-5 py-2.5 text-sm font-medium text-[#F8FAFC] transition-colors hover:border-white/20 hover:bg-[#151E29]"
            >
              <Play size={15} className="text-[#3B82F6]" />
              How It Works
            </a>
          </motion.div>

          {/* Compact Console Preview Card */}
          <motion.div
            initial={prefersReducedMotion ? false : { opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.4, duration: 0.55 }}
            className="relative mx-auto mt-14 max-w-4xl overflow-hidden rounded-2xl border border-white/10 bg-[#101720]/90 p-5 text-left shadow-2xl backdrop-blur-sm"
          >
            <BorderBeam duration={8} />
            <div className="flex flex-wrap items-center justify-between gap-3 border-b border-white/[0.06] pb-3.5">
              <div className="flex items-center gap-2 text-xs font-medium text-[#94A3B8]">
                <Terminal size={14} className="text-[#22C55E]" />
                <span>blackbox-console · prod-us-east-1</span>
              </div>
              <span className="inline-flex items-center gap-1.5 rounded-full border border-[#22C55E]/30 bg-[#22C55E]/10 px-2.5 py-0.5 text-[11px] font-medium text-[#22C55E]">
                <span className="h-1.5 w-1.5 rounded-full bg-[#22C55E]" />
                3 Services Monitored
              </span>
            </div>
            <div className="mt-4 grid grid-cols-1 gap-3 sm:grid-cols-3">
              {[
                { name: 'Payment Service', latency: '142 ms', status: 'HEALTHY' },
                { name: 'Inventory Service', latency: '96 ms', status: 'HEALTHY' },
                { name: 'User Service', latency: '78 ms', status: 'HEALTHY' },
              ].map((svc) => (
                <div
                  key={svc.name}
                  className="rounded-lg border border-white/[0.06] bg-[#151E29]/80 p-3.5"
                >
                  <div className="flex items-center justify-between">
                    <span className="text-xs font-medium text-[#F8FAFC]">{svc.name}</span>
                    <span className="text-[10px] font-semibold text-[#22C55E]">{svc.status}</span>
                  </div>
                  <div className="mt-2 font-mono text-sm text-[#94A3B8]">
                    p95: <span className="text-[#F8FAFC]">{svc.latency}</span>
                  </div>
                </div>
              ))}
            </div>
          </motion.div>
        </div>
      </section>

      {/* Feature Section */}
      <section id="features" className="mx-auto max-w-7xl px-6 py-20">
        <div className="max-w-2xl">
          <div className="text-xs font-semibold uppercase tracking-widest text-[#22C55E]">
            Core Platform
          </div>
          <h2 className="mt-2 text-2xl font-bold tracking-tight text-[#F8FAFC] sm:text-3xl">
            Built for rapid incident triage and root-cause clarity
          </h2>
          <p className="mt-3 text-sm leading-relaxed text-[#94A3B8]">
            Replace fragmented dashboards and manual log grepping with one cohesive workflow from detection to recovery.
          </p>
        </div>

        <div className="mt-10 grid grid-cols-1 gap-5 md:grid-cols-2 lg:grid-cols-4">
          {FEATURES.map((feat, index) => {
            const Icon = feat.icon
            return (
              <motion.div
                key={feat.title}
                initial={prefersReducedMotion ? false : { opacity: 0, y: 16 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.25 }}
                transition={{ duration: 0.4, delay: index * 0.06 }}
              >
                <SpotlightCard spotlightColor={feat.spotlight} className="h-full">
                  <div className="flex h-10 w-10 items-center justify-center rounded-lg border border-white/10 bg-[#151E29]">
                    <Icon size={18} className={feat.accent} />
                  </div>
                  <h3 className="mt-4 text-base font-semibold text-[#F8FAFC]">
                    {feat.title}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-[#94A3B8]">
                    {feat.description}
                  </p>
                </SpotlightCard>
              </motion.div>
            )
          })}
        </div>
      </section>

      {/* How BlackBox Works */}
      <section id="how" className="border-y border-white/[0.06] bg-[#101720]/40 py-20">
        <div className="mx-auto max-w-7xl px-6">
          <div className="text-center">
            <div className="text-xs font-semibold uppercase tracking-widest text-[#3B82F6]">
              How BlackBox Works
            </div>
            <h2 className="mt-2 text-2xl font-bold tracking-tight text-[#F8FAFC] sm:text-3xl">
              From anomalous spike to verified fix in three steps
            </h2>
          </div>

          <div className="mt-12 grid grid-cols-1 gap-6 md:grid-cols-3">
            {HOW_IT_WORKS.map((item, idx) => {
              const Icon = item.icon
              return (
                <motion.div
                  key={item.step}
                  initial={prefersReducedMotion ? false : { opacity: 0, y: 16 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.25 }}
                  transition={{ duration: 0.4, delay: idx * 0.08 }}
                  className="rounded-xl border border-white/[0.07] bg-[#101720] p-6"
                >
                  <div className="flex items-center justify-between">
                    <span className="font-mono text-xs font-semibold text-[#3B82F6]">
                      STEP {item.step}
                    </span>
                    <Icon size={18} className="text-[#22C55E]" />
                  </div>
                  <h3 className="mt-4 text-lg font-semibold text-[#F8FAFC]">
                    {item.title}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-[#94A3B8]">
                    {item.desc}
                  </p>
                </motion.div>
              )
            })}
          </div>
        </div>
      </section>

      {/* Incident Investigation Workflow + Capabilities */}
      <section id="workflow" className="mx-auto max-w-7xl px-6 py-20">
        <div className="grid grid-cols-1 items-center gap-10 lg:grid-cols-2">
          <div>
            <div className="text-xs font-semibold uppercase tracking-widest text-[#22C55E]">
              Incident Investigation Workflow
            </div>
            <h2 className="mt-2 text-2xl font-bold tracking-tight text-[#F8FAFC] sm:text-3xl">
              Connect metrics, logs, and commits automatically
            </h2>
            <p className="mt-3 text-sm leading-relaxed text-[#94A3B8]">
              When Payment Service latency spikes, BlackBox correlates connection-pool exhaustion logs with commit{' '}
              <code className="rounded bg-[#151E29] px-1.5 py-0.5 font-mono text-xs text-[#F8FAFC]">
                a3f9c21
              </code>{' '}
              and surfaces the exact file change for immediate engineer review.
            </p>

            <div className="mt-6 grid grid-cols-1 gap-3 sm:grid-cols-2">
              {CAPABILITIES.map((cap) => (
                <div
                  key={cap}
                  className="flex items-start gap-2.5 rounded-lg border border-white/[0.05] bg-[#101720] p-3 text-xs text-[#94A3B8]"
                >
                  <span className="mt-1 h-1.5 w-1.5 shrink-0 rounded-full bg-[#22C55E]" />
                  <span>{cap}</span>
                </div>
              ))}
            </div>

            <div className="mt-7 flex flex-wrap gap-3">
              <Link
                to="/incidents/INC-1042"
                className="inline-flex items-center gap-2 rounded-lg border border-[#3B82F6]/40 bg-[#3B82F6]/10 px-4 py-2.5 text-xs font-semibold text-[#F8FAFC] transition-colors hover:bg-[#3B82F6]/20"
              >
                Inspect Sample Investigation
                <ArrowRight size={14} />
              </Link>
            </div>
          </div>

          <div className="relative overflow-hidden rounded-2xl border border-white/10 bg-[#101720]">
            <BorderBeam colorFrom="#22C55E" colorTo="#3B82F6" duration={9} />
            <img
              src={networkMeshImg}
              alt="BlackBox AI correlation network graph"
              className="h-72 w-full object-cover opacity-80 sm:h-80"
            />
            <div className="border-t border-white/[0.06] bg-[#101720]/95 p-5">
              <div className="flex items-center justify-between text-xs">
                <span className="font-medium text-[#F8FAFC]">
                  AI Evidence Correlation Graph
                </span>
                <span className="font-mono text-[#22C55E]">MTTR &lt; 60s</span>
              </div>
              <p className="mt-1.5 text-xs text-[#94A3B8]">
                Links latency anomalies, database timeout logs, and offending schema/query commits into one actionable root-cause brief.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="border-t border-white/[0.06] bg-[#080B10] px-6 py-10">
        <div className="mx-auto flex max-w-7xl flex-col items-center justify-between gap-4 text-xs text-[#94A3B8] sm:flex-row">
          <div className="flex items-center gap-2">
            <span className="h-2.5 w-2.5 rounded-xs bg-[#22C55E]" />
            <span className="font-semibold text-[#F8FAFC]">BlackBox</span>
            <span>· AI-Powered Incident Detection &amp; Root Cause Analysis</span>
          </div>
          <div className="flex items-center gap-6">
            <Link to="/dashboard" className="hover:text-[#F8FAFC]">
              Dashboard
            </Link>
            <Link to="/monitoring" className="hover:text-[#F8FAFC]">
              Monitoring
            </Link>
            <Link to="/incidents" className="hover:text-[#F8FAFC]">
              Incidents
            </Link>
          </div>
        </div>
      </footer>
    </div>
  )
}
