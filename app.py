"""BlackBox: AI-Powered Incident Detection & Root Cause Analysis Prototype."""

import plotly.graph_objects as go
import streamlit as st

from modules.detector import (
    detect_anomalies_isolation_forest,
    detect_anomalies_zscore,
    get_incident_summary,
    load_metrics,
)
from modules.investigation import (
    analyze_with_gemini,
    get_relevant_evidence,
    load_commits,
    load_logs,
)
from modules.recovery import execute_recovery, get_recovery_options

st.set_page_config(
    page_title="BlackBox - Incident Detection & RCA",
    page_icon="📦",
    layout="wide",
)

st.title("BlackBox: AI Incident Detection & Root Cause Analysis")
st.caption(
    "A beginner-friendly prototype using prerecorded telemetry, anomaly detection, "
    "Google Gemini AI, and simulated recovery."
)

# --- Sidebar Controls ---
st.sidebar.header("Configuration")

selected_metric = st.sidebar.selectbox(
    "Metric to Monitor",
    options=["cpu_usage", "memory_usage", "latency_ms", "error_rate"],
    index=0,
)

detection_method = st.sidebar.radio(
    "Detection Method",
    options=["Z-Score (Simple)", "Isolation Forest (ML)"],
)

if detection_method == "Z-Score (Simple)":
    z_threshold = st.sidebar.slider(
        "Z-Score Threshold",
        min_value=0.5,
        max_value=3.0,
        value=1.2,
        step=0.1,
    )
else:
    contamination = st.sidebar.slider(
        "Expected Anomaly Ratio",
        min_value=0.05,
        max_value=0.45,
        value=0.30,
        step=0.05,
    )

st.sidebar.divider()
api_key_input = st.sidebar.text_input(
    "Gemini API Key (optional)",
    type="password",
    help="Leave blank to use GEMINI_API_KEY from .env or run in offline preview mode.",
)

# --- Load Data & Run Detection ---
metrics_df = load_metrics("data/metrics.csv")
logs_df = load_logs("data/logs.csv")
commits = load_commits("data/commits.json")

if detection_method == "Z-Score (Simple)":
    analyzed_df = detect_anomalies_zscore(
        metrics_df, metric=selected_metric, threshold=z_threshold
    )
else:
    analyzed_df = detect_anomalies_isolation_forest(
        metrics_df, contamination=contamination
    )

summary = get_incident_summary(analyzed_df, metric=selected_metric)
relevant_logs, relevant_commits = get_relevant_evidence(
    logs_df,
    commits,
    start_time=summary["start_time"],
    end_time=summary["end_time"],
)

# --- Main Tabs ---
tab_detect, tab_investigate, tab_recover = st.tabs(
    ["1. Incident Detection", "2. Root Cause Investigation", "3. Simulated Recovery"]
)

with tab_detect:
    st.subheader("System Telemetry & Anomaly Detection")

    col1, col2, col3, col4 = st.columns(4)
    col1.metric("Data Points", summary["total_points"])
    col2.metric("Anomalies Found", summary["anomaly_count"])
    col3.metric(
        "Peak Value",
        f"{summary['peak_value']:.2f}" if summary["peak_value"] is not None else "N/A",
    )
    col4.metric(
        "Status",
        "Incident Detected" if summary["anomaly_count"] > 0 else "Healthy",
    )

    fig = go.Figure()
    fig.add_trace(
        go.Scatter(
            x=analyzed_df["timestamp"],
            y=analyzed_df[selected_metric],
            mode="lines+markers",
            name=selected_metric,
            line=dict(color="#2563eb", width=2),
        )
    )

    anomalies = analyzed_df[analyzed_df["is_anomaly"]]
    if not anomalies.empty:
        fig.add_trace(
            go.Scatter(
                x=anomalies["timestamp"],
                y=anomalies[selected_metric],
                mode="markers",
                name="Detected Anomaly",
                marker=dict(color="#dc2626", size=12, symbol="circle-open", line=dict(width=3)),
            )
        )

    fig.update_layout(
        title=f"{selected_metric} Over Time",
        xaxis_title="Timestamp",
        yaxis_title=selected_metric,
        hovermode="x unified",
        height=420,
    )
    st.plotly_chart(fig, use_container_width=True)

    with st.expander("View Analyzed Metrics Table"):
        st.dataframe(analyzed_df, use_container_width=True)

with tab_investigate:
    st.subheader("Evidence & Gemini AI Root Cause Analysis")

    left_col, right_col = st.columns(2)
    with left_col:
        st.markdown("**Relevant Logs**")
        st.dataframe(relevant_logs, use_container_width=True, hide_index=True)

    with right_col:
        st.markdown("**Recent Commits**")
        for commit in relevant_commits:
            with st.container(border=True):
                st.markdown(f"**`{commit['commit_id']}`** — {commit['message']}")
                st.caption(
                    f"Author: {commit['author']} | Time: {commit['timestamp']} | "
                    f"Files: {', '.join(commit['files_changed'])}"
                )

    st.divider()
    if st.button("Analyze Root Cause with Gemini", type="primary"):
        with st.spinner("Analyzing logs, metrics, and commits..."):
            st.session_state["gemini_result"] = analyze_with_gemini(
                incident_summary=summary,
                logs_df=relevant_logs,
                commits=relevant_commits,
                api_key=api_key_input,
            )

    if "gemini_result" in st.session_state:
        result = st.session_state["gemini_result"]
        if result["mode"] == "gemini":
            st.success("Live Gemini AI Analysis")
        elif result["mode"] == "offline_fallback":
            st.info("Offline Preview Mode (No API Key)")
        else:
            st.error("API Error")
        st.markdown(result["analysis"])

with tab_recover:
    st.subheader("Simulated Incident Recovery")

    options = get_recovery_options()
    selected_action = st.selectbox(
        "Choose a Recovery Action",
        options=list(options.keys()),
        format_func=lambda key: options[key]["label"],
    )
    st.caption(options[selected_action]["description"])

    if st.button("Run Simulated Recovery", type="primary"):
        st.session_state["recovery_result"] = execute_recovery(selected_action)

    if "recovery_result" in st.session_state:
        rec = st.session_state["recovery_result"]
        if rec["success"]:
            st.success(f"Completed: {rec['action']}")
            st.markdown("**Execution Steps:**")
            for idx, step in enumerate(rec["steps"], start=1):
                st.write(f"{idx}. {step}")

            st.markdown("**Post-Recovery Health Metrics:**")
            m_cols = st.columns(4)
            for col, (metric_name, metric_val) in zip(
                m_cols, rec["post_metrics"].items()
            ):
                col.metric(metric_name, metric_val)
        else:
            st.error(rec["steps"][0])
