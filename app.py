"""BlackBox: AI-Powered Incident Detection and Root Cause Analysis (Initial Dashboard)."""

from datetime import datetime, timedelta
import pandas as pd
import plotly.graph_objects as go
import streamlit as st

st.set_page_config(
    page_title="BlackBox | SRE Monitoring",
    page_icon="⬛",
    layout="wide",
)

# --- Custom Dark SRE Styling (Black, Grey, Green, Blue) ---
st.markdown(
    """
    <style>
        .stApp {
            background-color: #090B0E;
            color: #E5E7EB;
        }
        .block-container {
            padding-top: 2rem;
            padding-bottom: 2rem;
        }
        .bb-header-title {
            font-size: 2.1rem;
            font-weight: 700;
            letter-spacing: -0.02em;
            color: #F9FAFB;
            margin-bottom: 0.15rem;
        }
        .bb-header-subtitle {
            font-size: 0.98rem;
            color: #9CA3AF;
            margin-bottom: 0;
        }
        .bb-service-card {
            background-color: #11161D;
            border: 1px solid #242B35;
            border-radius: 10px;
            padding: 1rem 1.2rem;
            margin-bottom: 0.5rem;
        }
        .bb-service-name {
            font-size: 1rem;
            font-weight: 600;
            color: #F3F4F6;
            margin-bottom: 0.45rem;
        }
        .bb-service-meta {
            font-size: 0.82rem;
            color: #9CA3AF;
            margin-top: 0.45rem;
        }
        .bb-badge-healthy {
            display: inline-block;
            background-color: rgba(34, 197, 94, 0.14);
            color: #22C55E;
            border: 1px solid rgba(34, 197, 94, 0.45);
            border-radius: 999px;
            padding: 0.18rem 0.65rem;
            font-size: 0.75rem;
            font-weight: 700;
            letter-spacing: 0.05em;
        }
        .bb-badge-degraded {
            display: inline-block;
            background-color: rgba(239, 68, 68, 0.14);
            color: #F87171;
            border: 1px solid rgba(239, 68, 68, 0.45);
            border-radius: 999px;
            padding: 0.18rem 0.65rem;
            font-size: 0.75rem;
            font-weight: 700;
            letter-spacing: 0.05em;
        }
        div[data-testid="stMetric"] {
            background-color: #11161D;
            border: 1px solid #242B35;
            border-radius: 10px;
            padding: 0.9rem 1.1rem;
        }
        div[data-testid="stMetricLabel"] {
            color: #9CA3AF;
        }
        div[data-testid="stMetricValue"] {
            color: #F9FAFB;
        }
    </style>
    """,
    unsafe_allow_html=True,
)


# --- Temporary Sample Data Helpers ---
def get_temporary_metrics(simulation_active: bool) -> pd.DataFrame:
    """Return temporary healthy or simulated-spike telemetry data."""
    base_time = datetime.now().replace(second=0, microsecond=0) - timedelta(minutes=55)
    timestamps = [base_time + timedelta(minutes=5 * i) for i in range(12)]

    latency = [118, 121, 119, 124, 122, 120, 125, 123, 121, 126, 122, 120]
    error_rate = [0.10, 0.12, 0.11, 0.13, 0.10, 0.12, 0.14, 0.11, 0.12, 0.13, 0.11, 0.10]
    cpu_usage = [32.4, 33.8, 34.1, 35.0, 34.6, 33.9, 35.4, 34.8, 33.5, 34.2, 33.8, 34.0]

    if simulation_active:
        latency[-3:] = [390, 840, 1120]
        error_rate[-3:] = [1.80, 6.40, 9.20]
        cpu_usage[-3:] = [68.5, 86.2, 93.4]

    return pd.DataFrame(
        {
            "timestamp": timestamps,
            "latency_ms": latency,
            "error_rate": error_rate,
            "cpu_usage": cpu_usage,
        }
    )


def get_service_statuses(simulation_active: bool) -> list[dict]:
    """Return status metadata for the three core services."""
    if not simulation_active:
        return [
            {
                "name": "Payment Service",
                "status": "HEALTHY",
                "uptime": "99.98%",
                "region": "us-east-1",
            },
            {
                "name": "Inventory Service",
                "status": "HEALTHY",
                "uptime": "99.99%",
                "region": "us-east-1",
            },
            {
                "name": "User Service",
                "status": "HEALTHY",
                "uptime": "99.97%",
                "region": "us-east-1",
            },
        ]

    return [
        {
            "name": "Payment Service",
            "status": "DEGRADED",
            "uptime": "98.40%",
            "region": "us-east-1",
        },
        {
            "name": "Inventory Service",
            "status": "HEALTHY",
            "uptime": "99.99%",
            "region": "us-east-1",
        },
        {
            "name": "User Service",
            "status": "HEALTHY",
            "uptime": "99.97%",
            "region": "us-east-1",
        },
    ]


def build_line_chart(
    df: pd.DataFrame,
    y_col: str,
    title: str,
    y_title: str,
    line_color: str,
) -> go.Figure:
    """Create a dark-themed interactive Plotly line chart."""
    fig = go.Figure()
    fig.add_trace(
        go.Scatter(
            x=df["timestamp"],
            y=df[y_col],
            mode="lines+markers",
            name=title,
            line=dict(color=line_color, width=2.5),
            marker=dict(size=6, color=line_color),
            hovertemplate="%{x|%H:%M}<br><b>%{y}</b> " + y_title + "<extra></extra>",
        )
    )
    fig.update_layout(
        title=dict(text=title, font=dict(size=15, color="#F3F4F6")),
        paper_bgcolor="#11161D",
        plot_bgcolor="#0B0F14",
        font=dict(color="#9CA3AF"),
        xaxis=dict(
            showgrid=True,
            gridcolor="#1F2937",
            tickformat="%H:%M",
            title=None,
        ),
        yaxis=dict(
            showgrid=True,
            gridcolor="#1F2937",
            title=y_title,
            zeroline=False,
        ),
        margin=dict(l=45, r=20, t=45, b=35),
        height=300,
        hovermode="x unified",
    )
    return fig


# --- Session State Initialization ---
if "simulation_active" not in st.session_state:
    st.session_state.simulation_active = False

if "incident_history" not in st.session_state:
    st.session_state.incident_history = [
        {
            "Incident ID": "INC-1041",
            "Timestamp": "2026-12-05 14:22:00",
            "Service": "Inventory Service",
            "Severity": "LOW",
            "Summary": "Brief cache warmup latency spike (temporary sample)",
            "Status": "RESOLVED",
        },
        {
            "Incident ID": "INC-1042",
            "Timestamp": "2026-12-06 09:10:00",
            "Service": "User Service",
            "Severity": "MEDIUM",
            "Summary": "Elevated auth token validation time (temporary sample)",
            "Status": "RESOLVED",
        },
    ]


# --- Header & Simulation Control ---
header_left, header_right = st.columns([3, 1.4], vertical_alignment="center")

with header_left:
    st.markdown('<div class="bb-header-title">⬛ BlackBox</div>', unsafe_allow_html=True)
    st.markdown(
        '<p class="bb-header-subtitle">AI-Powered Incident Detection and Root Cause Analysis</p>',
        unsafe_allow_html=True,
    )

with header_right:
    btn_col1, btn_col2 = st.columns([1.4, 1])
    with btn_col1:
        if st.button(
            "Start Incident Simulation",
            type="primary",
            use_container_width=True,
            disabled=st.session_state.simulation_active,
        ):
            st.session_state.simulation_active = True
            next_id = f"INC-{1043 + len(st.session_state.incident_history) - 2}"
            st.session_state.incident_history.insert(
                0,
                {
                    "Incident ID": next_id,
                    "Timestamp": datetime.now().strftime("%Y-%m-%d %H:%M:%S"),
                    "Service": "Payment Service",
                    "Severity": "HIGH",
                    "Summary": "Simulated latency, error rate, and CPU spike",
                    "Status": "ACTIVE",
                },
            )
            st.rerun()

    with btn_col2:
        if st.button(
            "Reset",
            use_container_width=True,
            disabled=not st.session_state.simulation_active,
        ):
            st.session_state.simulation_active = False
            for item in st.session_state.incident_history:
                if item["Status"] == "ACTIVE":
                    item["Status"] = "RESOLVED"
            st.rerun()

st.divider()

# --- Service Status Cards ---
st.subheader("Service Status")
services = get_service_statuses(st.session_state.simulation_active)
svc_cols = st.columns(3)

for col, svc in zip(svc_cols, services):
    badge_class = (
        "bb-badge-healthy" if svc["status"] == "HEALTHY" else "bb-badge-degraded"
    )
    with col:
        st.markdown(
            f"""
            <div class="bb-service-card">
                <div class="bb-service-name">{svc['name']}</div>
                <span class="{badge_class}">{svc['status']}</span>
                <div class="bb-service-meta">Uptime: {svc['uptime']} &nbsp;|&nbsp; Region: {svc['region']}</div>
            </div>
            """,
            unsafe_allow_html=True,
        )

st.write("")

# --- Key Metric Cards ---
metrics_df = get_temporary_metrics(st.session_state.simulation_active)

avg_latency = metrics_df["latency_ms"].mean()
avg_error_rate = metrics_df["error_rate"].mean()
avg_cpu = metrics_df["cpu_usage"].mean()

st.subheader("System Telemetry Overview")
m_col1, m_col2, m_col3 = st.columns(3)

with m_col1:
    st.metric(
        label="Average Latency",
        value=f"{avg_latency:.1f} ms",
        delta="+174.2 ms" if st.session_state.simulation_active else "-3.2 ms",
        delta_color="inverse",
    )

with m_col2:
    st.metric(
        label="Error Rate",
        value=f"{avg_error_rate:.2f}%",
        delta="+1.36%" if st.session_state.simulation_active else "-0.02%",
        delta_color="inverse",
    )

with m_col3:
    st.metric(
        label="CPU Usage",
        value=f"{avg_cpu:.1f}%",
        delta="+12.2%" if st.session_state.simulation_active else "-0.8%",
        delta_color="inverse",
    )

st.write("")

# --- Interactive Plotly Line Charts ---
st.subheader("Live Telemetry Trends")
chart_col1, chart_col2, chart_col3 = st.columns(3)

with chart_col1:
    latency_color = "#38BDF8" if not st.session_state.simulation_active else "#F87171"
    st.plotly_chart(
        build_line_chart(
            metrics_df,
            y_col="latency_ms",
            title="Latency",
            y_title="ms",
            line_color=latency_color,
        ),
        use_container_width=True,
    )

with chart_col2:
    error_color = "#22C55E" if not st.session_state.simulation_active else "#F87171"
    st.plotly_chart(
        build_line_chart(
            metrics_df,
            y_col="error_rate",
            title="Error Rate",
            y_title="%",
            line_color=error_color,
        ),
        use_container_width=True,
    )

with chart_col3:
    cpu_color = "#22C55E" if not st.session_state.simulation_active else "#FBBF24"
    st.plotly_chart(
        build_line_chart(
            metrics_df,
            y_col="cpu_usage",
            title="CPU Usage",
            y_title="%",
            line_color=cpu_color,
        ),
        use_container_width=True,
    )

st.divider()

# --- Incident History Section ---
st.subheader("Incident History")
history_df = pd.DataFrame(st.session_state.incident_history)
st.dataframe(history_df, use_container_width=True, hide_index=True)
