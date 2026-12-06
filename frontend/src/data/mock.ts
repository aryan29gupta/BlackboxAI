export interface TelemetryPoint {
  time: string
  latency: number
  errorRate: number
  cpu: number
  memory: number
  isAnomaly?: boolean
}

export interface ServiceItem {
  id: string
  name: string
  status: 'healthy' | 'degraded' | 'critical'
  uptime: string
  latencyMs: number
  errorRate: number
  cpu: number
  memory: number
  region: string
  version: string
}

export interface IncidentItem {
  id: string
  title: string
  service: string
  severity: 'critical' | 'high' | 'medium' | 'low'
  timestamp: string
  status: 'investigating' | 'resolved'
  summary: string
  rootCause: string
  recommendedAction: string
  commit: {
    id: string
    message: string
    author: string
    timestamp: string
    files: string[]
    diffBefore: string
    diffAfter: string
  } | null
  logs: {
    timestamp: string
    level: 'INFO' | 'WARNING' | 'ERROR' | 'CRITICAL'
    service: string
    message: string
  }[]
}

export const HEALTHY_TELEMETRY: TelemetryPoint[] = [
  { time: '10:00', latency: 118, errorRate: 0.2, cpu: 24.5, memory: 38.2 },
  { time: '10:02', latency: 125, errorRate: 0.3, cpu: 26.1, memory: 39.0 },
  { time: '10:04', latency: 142, errorRate: 0.2, cpu: 28.4, memory: 40.5 },
  { time: '10:06', latency: 131, errorRate: 0.4, cpu: 27.0, memory: 41.1 },
  { time: '10:08', latency: 155, errorRate: 0.3, cpu: 31.2, memory: 42.8 },
  { time: '10:10', latency: 168, errorRate: 0.5, cpu: 33.5, memory: 44.0 },
  { time: '10:12', latency: 149, errorRate: 0.2, cpu: 29.8, memory: 43.2 },
  { time: '10:14', latency: 136, errorRate: 0.3, cpu: 28.1, memory: 42.5 },
  { time: '10:16', latency: 174, errorRate: 0.6, cpu: 35.4, memory: 46.3 },
  { time: '10:18', latency: 192, errorRate: 0.5, cpu: 38.0, memory: 48.1 },
  { time: '10:20', latency: 165, errorRate: 0.4, cpu: 34.2, memory: 45.9 },
  { time: '10:22', latency: 152, errorRate: 0.3, cpu: 32.1, memory: 44.7 },
]

export const INCIDENT_TELEMETRY: TelemetryPoint[] = [
  { time: '10:00', latency: 118, errorRate: 0.2, cpu: 24.5, memory: 38.2 },
  { time: '10:03', latency: 131, errorRate: 0.4, cpu: 27.0, memory: 41.1 },
  { time: '10:06', latency: 149, errorRate: 0.2, cpu: 29.8, memory: 43.2 },
  { time: '10:09', latency: 192, errorRate: 0.5, cpu: 38.0, memory: 48.1 },
  { time: '10:12', latency: 144, errorRate: 0.2, cpu: 30.5, memory: 44.8 },
  { time: '10:15', latency: 198, errorRate: 0.5, cpu: 39.1, memory: 52.0 },
  { time: '10:18', latency: 215, errorRate: 0.6, cpu: 41.8, memory: 54.2 },
  { time: '10:20', latency: 680, errorRate: 4.8, cpu: 56.4, memory: 62.5, isAnomaly: true },
  { time: '10:22', latency: 1940, errorRate: 22.4, cpu: 80.5, memory: 74.8, isAnomaly: true },
  { time: '10:24', latency: 2680, errorRate: 35.6, cpu: 88.9, memory: 81.3, isAnomaly: true },
  { time: '10:26', latency: 2875, errorRate: 41.5, cpu: 93.0, memory: 85.9, isAnomaly: true },
  { time: '10:28', latency: 2985, errorRate: 44.6, cpu: 94.9, memory: 89.2, isAnomaly: true },
]

export const HEALTHY_SERVICES: ServiceItem[] = [
  {
    id: 'payment-service',
    name: 'Payment Service',
    status: 'healthy',
    uptime: '99.98%',
    latencyMs: 142,
    errorRate: 0.3,
    cpu: 31,
    memory: 44,
    region: 'us-east-1',
    version: 'v2.14.0',
  },
  {
    id: 'inventory-service',
    name: 'Inventory Service',
    status: 'healthy',
    uptime: '99.99%',
    latencyMs: 96,
    errorRate: 0.1,
    cpu: 24,
    memory: 39,
    region: 'us-east-1',
    version: 'v1.9.3',
  },
  {
    id: 'user-service',
    name: 'User Service',
    status: 'healthy',
    uptime: '99.97%',
    latencyMs: 78,
    errorRate: 0.2,
    cpu: 28,
    memory: 41,
    region: 'us-east-1',
    version: 'v3.2.1',
  },
]

export const INCIDENT_SERVICES: ServiceItem[] = [
  {
    id: 'payment-service',
    name: 'Payment Service',
    status: 'critical',
    uptime: '98.12%',
    latencyMs: 2890,
    errorRate: 42.1,
    cpu: 93,
    memory: 88,
    region: 'us-east-1',
    version: 'v2.14.1 (a3f9c21)',
  },
  {
    id: 'inventory-service',
    name: 'Inventory Service',
    status: 'healthy',
    uptime: '99.99%',
    latencyMs: 104,
    errorRate: 0.2,
    cpu: 27,
    memory: 41,
    region: 'us-east-1',
    version: 'v1.9.3',
  },
  {
    id: 'user-service',
    name: 'User Service',
    status: 'healthy',
    uptime: '99.97%',
    latencyMs: 84,
    errorRate: 0.2,
    cpu: 30,
    memory: 43,
    region: 'us-east-1',
    version: 'v3.2.1',
  },
]

export const BASE_INCIDENTS: IncidentItem[] = [
  {
    id: 'INC-1042',
    title: 'Payment transaction latency spike & DB pool exhaustion',
    service: 'Payment Service',
    severity: 'critical',
    timestamp: '2026-12-06 10:20:30',
    status: 'investigating',
    summary:
      'Payment Service p95 latency surged from 198 ms to 2,985 ms and error rate climbed to 44.6% immediately following deployment of commit a3f9c21 at 10:19:15.',
    rootCause:
      'Commit a3f9c21 ("Optimize payment transaction query") modified payment/database.py and accidentally removed the composite index on transactions(status, created_at). Full-table scans exhausted all 50 database connections, triggering cascading timeouts.',
    recommendedAction:
      'Roll back commit a3f9c21 to restore the previous query plan and index, then drain queued checkout requests and verify DB pool utilization drops below 35%.',
    commit: {
      id: 'a3f9c21',
      message: 'Optimize payment transaction query',
      author: 'demo-developer',
      timestamp: '2026-12-06 10:19:00',
      files: ['payment/database.py', 'payment/transactions.py'],
      diffBefore:
        'CREATE INDEX idx_txn_status_created ON transactions(status, created_at);\nSELECT id, amount FROM transactions WHERE status = $1 ORDER BY created_at DESC;',
      diffAfter:
        '-- Removed idx_txn_status_created during query refactor\nSELECT * FROM transactions WHERE status = $1 ORDER BY created_at DESC;',
    },
    logs: [
      {
        timestamp: '10:19:15',
        level: 'INFO',
        service: 'payment-service',
        message: 'Rolled out commit a3f9c21 (Optimize payment transaction query)',
      },
      {
        timestamp: '10:20:30',
        level: 'WARNING',
        service: 'payment-service',
        message: 'Database query latency warning: SELECT on transactions table took 640ms (missing index scan)',
      },
      {
        timestamp: '10:23:12',
        level: 'ERROR',
        service: 'payment-service',
        message: 'Database timeout: query exceeded 2500ms limit while fetching pending payment records',
      },
      {
        timestamp: '10:24:25',
        level: 'ERROR',
        service: 'payment-service',
        message: 'Payment transaction failure: txn_85104 aborted due to upstream DB read timeout',
      },
      {
        timestamp: '10:27:05',
        level: 'CRITICAL',
        service: 'payment-service',
        message: 'Connection pool exhaustion: 50/50 DB connections active, 118 requests waiting in queue',
      },
    ],
  },
  {
    id: 'INC-1041',
    title: 'User token validation latency elevation',
    service: 'User Service',
    severity: 'medium',
    timestamp: '2026-12-06 08:40:12',
    status: 'resolved',
    summary:
      'Brief 4-minute spike in JWT verification latency on User Service during key-rotation cache refresh.',
    rootCause:
      'Cold JWKS cache after scheduled key rotation caused synchronous identity-provider lookups.',
    recommendedAction: 'Pre-warm JWKS cache 10 minutes prior to key rotation.',
    commit: null,
    logs: [
      {
        timestamp: '08:40:12',
        level: 'WARNING',
        service: 'user-service',
        message: 'JWKS cache miss triggered synchronous key fetch (290ms)',
      },
      {
        timestamp: '08:44:05',
        level: 'INFO',
        service: 'user-service',
        message: 'JWKS cache populated; latency returned to 78ms',
      },
    ],
  },
  {
    id: 'INC-1040',
    title: 'Inventory stock sync retry burst',
    service: 'Inventory Service',
    severity: 'low',
    timestamp: '2026-12-05 16:15:44',
    status: 'resolved',
    summary:
      'Minor retry burst during warehouse batch sync; auto-recovered without customer impact.',
    rootCause: 'Transient warehouse webhook rate-limit during peak inventory reconciliation.',
    recommendedAction: 'Keep exponential backoff enabled on batch sync worker.',
    commit: null,
    logs: [
      {
        timestamp: '16:15:44',
        level: 'WARNING',
        service: 'inventory-service',
        message: 'Webhook rate-limit 429 received; backing off for 2s',
      },
      {
        timestamp: '16:17:10',
        level: 'INFO',
        service: 'inventory-service',
        message: 'Batch sync completed cleanly (0 dropped updates)',
      },
    ],
  },
]
