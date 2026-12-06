# Machine Learning Approach (`ml/`)

> **Status**: **Experimental component** — not integrated into the live frontend or backend.

## Algorithm
BlackBox uses Scikit-learn's **Isolation Forest** (`sklearn.ensemble.IsolationForest`), an unsupervised tree-based anomaly detection algorithm well-suited for multivariate infrastructure telemetry.

## Features
Four numerical features are extracted and standardized via `StandardScaler` in `ml/preprocessing/preprocess.py`:
- `latency_ms`
- `error_rate`
- `cpu_usage`
- `memory_usage`

## Pipeline Structure
- `ml/data/training_data.csv` & `ml/data/testing_data.csv`: Small synthetic datasets with binary `label` (`0` = normal, `1` = anomaly).
- `ml/training/train_isolation_forest.py`: Fits `IsolationForest` and saves `{model, scaler}` locally to `ml/models/isolation_forest.joblib`.
- `ml/evaluation/evaluate_model.py`: Evaluates predictions against `testing_data.csv` using `precision_score`, `recall_score`, and `f1_score`.

*No evaluation metrics are claimed here until the training and evaluation scripts are executed locally.*
