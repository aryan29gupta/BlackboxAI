import pandas as pd

def preprocess(df):
    cols = ["latency_ms","error_rate","cpu_usage","memory_usage"]
    return df[cols].fillna(0)