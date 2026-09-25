import importlib.util
import sys
import tempfile
import unittest
from pathlib import Path


SCRIPT_PATH = Path(__file__).resolve().parents[1] / "generate-flyer-events.py"
SPEC = importlib.util.spec_from_file_location("generate_flyer_events", SCRIPT_PATH)
MODULE = importlib.util.module_from_spec(SPEC)
assert SPEC.loader
sys.modules[SPEC.name] = MODULE
SPEC.loader.exec_module(MODULE)


class FlyerEventTests(unittest.TestCase):
    def test_extracts_single_day_event_from_filename(self):
        root = Path("C:/site")
        event = MODULE.event_from_filename(
            root / "assets/flyers/2026-09-26-shri-sundarkand-path-maroon-gold-hero-left.png",
            root,
        )

        self.assertEqual(event["title"], "Shri Sundarkand Path")
        self.assertEqual(event["date"], "2026-09-26")
        self.assertNotIn("endDate", event)
        self.assertEqual(event["typeLabel"], "Temple Event")

    def test_extracts_multi_day_event_from_filename(self):
        root = Path("C:/site")
        event = MODULE.event_from_filename(
            root / "assets/flyers/"
            "2026-10-11-to-2026-10-19-shri-chaitra-navratri-mahotsav-kumkum-marigold-balanced.png",
            root,
        )

        self.assertEqual(event["title"], "Shri Chaitra Navratri Mahotsav")
        self.assertEqual(event["date"], "2026-10-11")
        self.assertEqual(event["endDate"], "2026-10-19")
        self.assertEqual(event["typeLabel"], "Multi-day Event")

    def test_sorts_single_day_before_multi_day_with_same_start(self):
        events = [
            {"title": "Long Festival", "date": "2026-10-11", "endDate": "2026-10-19"},
            {"title": "Morning Puja", "date": "2026-10-11"},
            {"title": "Earlier Event", "date": "2026-10-10"},
        ]

        events.sort(key=MODULE.event_sort_key)

        self.assertEqual(
            [event["title"] for event in events],
            ["Earlier Event", "Morning Puja", "Long Festival"],
        )

    def test_rejects_invalid_or_reversed_date_ranges(self):
        root = Path("C:/site")
        with self.assertRaisesRegex(MODULE.FlyerError, "end date must be after"):
            MODULE.event_from_filename(
                root / "assets/flyers/2026-10-19-to-2026-10-11-navratri.png",
                root,
            )

    def test_generator_uses_only_current_directory_contents(self):
        with tempfile.TemporaryDirectory() as temporary_directory:
            root = Path(temporary_directory)
            flyers = root / "assets" / "flyers"
            flyers.mkdir(parents=True)
            (flyers / "2026-09-26-sundarkand-path.png").touch()
            (flyers / "2026-09-26-to-2026-10-10-shraddha-pitru-paksha.png").touch()
            (flyers / "every-monday-rudrak-abhishekam.png").touch()

            events = MODULE.generate(root)

            self.assertEqual(len(events), 2)
            self.assertEqual(events[0]["title"], "Sundarkand Path")
            self.assertEqual(events[1]["title"], "Shraddha Pitru Paksha")


if __name__ == "__main__":
    unittest.main()
