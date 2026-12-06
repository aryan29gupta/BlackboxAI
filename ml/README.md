# BlackBox ML (Experimental)

This directory contains **experimental** anomaly detection code for the BlackBox college project. It is **not** an integrated production detector.

## Structure
- `data/`: Small synthetic training and testing CSVs (`latency_ms`, `error_rate`, `cpu_usage`, `memory_usage`, `label`).
- `preprocessing/preprocess.py`: Feature selection and `StandardScaler` preprocessing.
- `training/train_isolation_forest.py`: Trains an experimental Scikit-learn `IsolationForest` and saves it locally to `models/isolation_forest.joblib`.
- `evaluation/evaluate_model.py`: Computes precision, recall, and F1-score against `testing_data.csv`.
- `notebooks/anomaly_detection_experiment.ipynb`: Exploratory experiment notebook.

## Running Locally (from repository root)
```powershell
pip install -r ml/requirements.txt
python -m ml.training.train_isolation_forest
python -m ml.evaluation.evaluate_model
```
