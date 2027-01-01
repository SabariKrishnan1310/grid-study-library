import json
from pathlib import Path
import subprocess
import sys
import unittest

ROOT = Path(__file__).resolve().parents[1]


class PythonStudyTests(unittest.TestCase):
    def test_program_outputs(self):
        data = json.loads((ROOT / "scripts/content/ai-python-study.json").read_text())
        self.assertGreaterEqual(len(data["programs"]), 15)
        for title, code, stdin, expected in data["programs"]:
            with self.subTest(program=title):
                result = subprocess.run(
                    [sys.executable, "-c", code], input=stdin, text=True,
                    capture_output=True, timeout=3, check=True,
                )
                self.assertEqual(result.stdout, expected)
                self.assertEqual(result.stderr, "")

    def test_published_editions_match(self):
        folder = ROOT / "content/editions/grade-9-ai-python-reviewed"
        for tier in ("academic", "revision", "recall"):
            body = (folder / (tier + ".md")).read_text().strip()
            for prefix in ("grade-9-ai-python-reviewed-grid-", "grade-9-ai-python-study-grid-"):
                page = (ROOT / "content/chapters" / (prefix + tier + ".md")).read_text()
                published = page.split("---", 2)[2].split("\n## Source references")[0].strip()
                self.assertEqual(published, body)


if __name__ == "__main__":
    unittest.main()
