"""Log, commit evidence, and Google Gemini root cause analysis."""

import json
import os
import pandas as pd

try:
    from dotenv import load_dotenv

    # Load variables from .env if present (e.g., GEMINI_API_KEY)
    load_dotenv()
except ImportError:
    pass


def load_logs(csv_path: str = "data/logs.csv") -> pd.DataFrame:
    """Load prerecorded application logs from CSV."""
    df = pd.read_csv(csv_path)
    df["timestamp"] = pd.to_datetime(df["timestamp"])
    return df.sort_values("timestamp").reset_index(drop=True)


def load_commits(json_path: str = "data/commits.json") -> list[dict]:
    """Load simulated git commit history from JSON."""
    with open(json_path, "r", encoding="utf-8") as f:
        return json.load(f)


def get_relevant_evidence(
    logs_df: pd.DataFrame,
    commits: list[dict],
    start_time=None,
    end_time=None,
) -> tuple[pd.DataFrame, list[dict]]:
    """Filter logs and commits around the detected incident window."""
    if start_time is not None and end_time is not None:
        window_start = pd.to_datetime(start_time) - pd.Timedelta(minutes=10)
        window_end = pd.to_datetime(end_time) + pd.Timedelta(minutes=10)
        filtered_logs = logs_df[
            (logs_df["timestamp"] >= window_start)
            & (logs_df["timestamp"] <= window_end)
        ].copy()
    else:
        filtered_logs = logs_df[
            logs_df["level"].isin(["WARNING", "ERROR", "CRITICAL"])
        ].copy()

    # Keep all commits made before or during the incident window for context.
    if end_time is not None:
        cutoff = pd.to_datetime(end_time)
        filtered_commits = [
            c for c in commits if pd.to_datetime(c["timestamp"]) <= cutoff
        ]
    else:
        filtered_commits = commits

    return filtered_logs, filtered_commits


def build_investigation_prompt(
    incident_summary: dict,
    logs_df: pd.DataFrame,
    commits: list[dict],
) -> str:
    """Format metrics summary, logs, and commits into a clear Gemini prompt."""
    logs_text = "\n".join(
        f"- [{row['timestamp']}] {row['level']} ({row['service']}): {row['message']}"
        for _, row in logs_df.iterrows()
    )

    commits_text = "\n".join(
        f"- {c['commit_id']} at {c['timestamp']} by {c['author']}: "
        f"{c['message']} (files: {', '.join(c['files_changed'])})"
        for c in commits
    )

    return f"""You are an expert Site Reliability Engineer (SRE) helping investigate a production incident.

Incident Summary:
- Monitored Metric: {incident_summary.get('metric')}
- Anomalous Data Points: {incident_summary.get('anomaly_count')} of {incident_summary.get('total_points')}
- Incident Window: {incident_summary.get('start_time')} to {incident_summary.get('end_time')}
- Peak Value: {incident_summary.get('peak_value')} at {incident_summary.get('peak_time')}

Relevant Logs:
{logs_text or 'No logs available.'}

Recent Commits:
{commits_text or 'No commits available.'}

Please provide a concise, beginner-friendly root cause analysis with:
1. Probable Root Cause (which commit or service caused it and why)
2. Supporting Evidence (connect specific timestamps in logs, metrics, and commits)
3. Recommended Immediate Fix
"""


def analyze_with_gemini(
    incident_summary: dict,
    logs_df: pd.DataFrame,
    commits: list[dict],
    api_key: str | None = None,
    model_name: str = "gemini-2.5-flash",
) -> dict:
    """Send incident evidence to Gemini API, with an offline fallback if no key is set."""
    resolved_key = (api_key or os.getenv("GEMINI_API_KEY", "")).strip()

    if not resolved_key:
        return {
            "mode": "offline_fallback",
            "analysis": (
                "**Offline Preview (No Gemini API Key Provided)**\n\n"
                "1. **Probable Root Cause:** Commit `c3d9f12` (deployed at `10:32:05`) "
                "introduced an unbounded in-memory cache in `services/checkout/cache_loader.py` "
                "and an aggressive DB retry loop in `db_client.py`.\n"
                "2. **Supporting Evidence:** Shortly after `10:30`, CPU, memory, latency, "
                "and error rates spiked (`10:35`–`10:55`), accompanied by `checkout-service` "
                "DB pool warnings, timeouts, and heap > 90% critical logs.\n"
                "3. **Recommended Fix:** Roll back commit `c3d9f12`, clear the cache, and "
                "verify checkout latency returns to baseline.\n\n"
                "_Tip: Add your `GEMINI_API_KEY` in the sidebar or `.env` file to run live Gemini AI analysis._"
            ),
        }

    prompt = build_investigation_prompt(incident_summary, logs_df, commits)

    try:
        from google import genai

        client = genai.Client(api_key=resolved_key)
        response = client.models.generate_content(
            model=model_name,
            contents=prompt,
        )
        return {
            "mode": "gemini",
            "analysis": response.text or "Gemini returned an empty response.",
        }
    except ImportError:
        return {
            "mode": "error",
            "analysis": (
                "The `google-genai` package is not installed. "
                "Run `pip install -r requirements.txt` and try again."
            ),
        }
    except Exception as exc:
        return {
            "mode": "error",
            "analysis": f"Gemini API call failed: {exc}",
        }
