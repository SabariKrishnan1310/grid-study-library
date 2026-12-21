"""Refresh the locally hosted page images for PDF-only reading resources.
Requires Poppler's pdftoppm and Pillow. Original PDFs remain unchanged.
"""
import json
import subprocess
import tempfile
from pathlib import Path
from PIL import Image

root = Path(__file__).resolve().parent.parent
dest = root / "public/media"
dest.mkdir(parents=True, exist_ok=True)
sizes = {}
for note in sorted((root / "content/chapters").glob("*.md")):
    source = note.read_text()
    if not source.startswith("---\n{"):
        continue
    meta = json.loads(source.split("---\n", 2)[1])
    if not meta.get("pdfOnly"):
        continue
    with tempfile.TemporaryDirectory() as tmp:
        subprocess.run(["pdftoppm", "-r", "140", "-png",
                        str(root / "public/archive" / meta["archive"]),
                        str(Path(tmp) / "page")], check=True)
        pages = sorted(Path(tmp).glob("page-*.png"))
        for number, page in enumerate(pages, 1):
            with Image.open(page) as image:
                name = f'{meta["id"]}-page-{number}.webp'
                image.save(dest / name, "WEBP", quality=88, method=6)
                sizes[name] = list(image.size)
        print(meta["id"], len(pages))
root.joinpath("scripts/pdf-page-sizes.json").write_text(
    json.dumps(sizes, indent=2) + "\n"
)
