"""Unit tests for backend synthetic data-loading utilities."""

from pathlib import Path
import sys
import unittest

BACKEND_DIR = Path(__file__).resolve().parents[1]
if str(BACKEND_DIR) not in sys.path:
    sys.path.insert(0, str(BACKEND_DIR))

from app.services.data_loader import (  # noqa: E402
    load_deployment_history,
    load_incident_history,
    load_service_metrics,
)


class TestDataLoader(unittest.TestCase):
    def test_load_service_metrics(self) -> None:
        rows = load_service_metrics()
        self.assertGreater(len(rows), 0)
        self.assertIn("latency_ms", rows[0])

    def test_load_incident_history(self) -> None:
        incidents = load_incident_history()
        self.assertGreater(len(incidents), 0)
        self.assertEqual(incidents[0]["id"], "INC-1042")

    def test_load_deployment_history(self) -> None:
        deployments = load_deployment_history()
        self.assertGreater(len(deployments), 0)
        self.assertEqual(deployments[0]["commit_id"], "a3f9c21")


if __name__ == "__main__":
    unittest.main()
