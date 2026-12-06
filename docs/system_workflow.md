# BlackBox System Workflow

1. **Telemetry Ingestion (Simulated in UI / Planned in Backend)**:
   Microservices (`payment-service`, `inventory-service`, `user-service`) emit latency, error rate, CPU, memory, and request-count metrics.
2. **Anomaly Detection (Experimental in `ml/`, Simulated in UI)**:
   Metrics are evaluated for abnormal spikes (e.g., latency rising from ~150 ms to >2,500 ms and error rate climbing above 30%).
3. **Incident Generation (Simulated in UI, Read-Only Loader in Backend)**:
   When a threshold or anomaly condition is triggered, an incident record (`INC-1042`) is surfaced on the Dashboard and Incidents queue.
4. **Log & Deployment Evidence Correlation (Simulated in UI, Planned in Backend)**:
   BlackBox aligns timestamped database warnings, timeouts, and connection-pool exhaustion logs with recent deployments (commit `a3f9c21`).
5. **Root-Cause Analysis (Simulated in UI, Planned via Gemini API in Backend)**:
   Evidence is synthesized into a clear explanation: commit `a3f9c21` removed a composite database index in `payment/database.py`, causing full-table scans.
6. **Recovery Workflow (Simulated in UI, Planned in Backend)**:
   Engineers review the recommended remediation and approve a simulated rollback to restore healthy service baselines.
