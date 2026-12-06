# Dataset Description

> **Note**: All files in `data/` are **synthetic demonstration records** created for academic simulation and testing. They are not real production telemetry or real GitHub commits.

## Incident Storyline
- **10:00 – 10:19**: All three services (`payment-service`, `inventory-service`, `user-service`) operate within healthy baselines.
- **10:19:00**: Simulated commit `a3f9c21` (*"Optimize payment transaction query"*) is deployed to `payment-service`, accidentally removing a composite database index.
- **10:20 – 10:29**: `payment-service` latency spikes to 2,520–2,985 ms, error rate reaches 31.2–44.6%, CPU hits 86.1–94.9%, memory reaches 78.6–89.2%, and DB connection pool exhaustion (`50/50`) occurs. `inventory-service` and `user-service` remain healthy.

## Files in `data/`
- `metrics.csv`: Aggregated 30-row time series (20 healthy + 10 abnormal rows).
- `service_metrics.csv`, `payment_service_metrics.csv`, `inventory_service_metrics.csv`, `user_service_metrics.csv`: Per-service telemetry including `request_count`.
- `anomaly_samples.csv`: Subset of normal (`0`) and abnormal (`1`) labeled rows.
- `logs.json`, `logs.csv`, `application_logs.json`, `error_logs.json`: Timestamped application and database error logs.
- `commits.json`, `deployment_history.json`: Simulated commit `a3f9c21` metadata.
- `incident_history.json`, `service_metadata.json`: Incident queue and service ownership metadata.
