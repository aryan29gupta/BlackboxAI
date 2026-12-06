import pandas as pd
from sklearn.ensemble import IsolationForest
from ml.preprocessing.preprocess import preprocess

df = pd.read_csv("ml/data/training_data.csv")
X = preprocess(df)
model = IsolationForest(contamination=0.25, random_state=42)
model.fit(X)
print("trained")